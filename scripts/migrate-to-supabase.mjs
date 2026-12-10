// Copy the whole database (schema + all rows) from the current DATABASE_URL
// (Neon) to SUPABASE_DATABASE_URL, verify row counts, then point .env at Supabase.
//
//   node scripts/migrate-to-supabase.mjs --dry-run   # read-only: show source tables + row counts
//   node scripts/migrate-to-supabase.mjs             # migrate, verify, switch .env
//   node scripts/migrate-to-supabase.mjs --replace   # same, but wipe target tables that already have rows
//   node scripts/migrate-to-supabase.mjs --no-switch # migrate + verify, leave .env alone
//
// The source is only ever read (READ ONLY transaction). Nothing is deleted from Neon.
// After a successful run, .env gets:
//   DATABASE_URL=<Supabase URL>   NEON_DATABASE_URL=<old Neon URL, kept as backup>
import fs from 'node:fs'
import path from 'node:path'
import { execSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import pg from 'pg'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const envPath = path.join(root, '.env')
const args = new Set(process.argv.slice(2))
const DRY = args.has('--dry-run')
const REPLACE = args.has('--replace')
const SWITCH = !args.has('--no-switch')

const fileEnv = {}
for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/)
  if (m) fileEnv[m[1]] = m[2].trim().replace(/^"|"$/g, '')
}
const env = (k) => process.env[k] || fileEnv[k]
const mask = (u) => u.replace(/(:\/\/[^:]+:)[^@]*@/, '$1***@')

// Source = the old Neon DB. If a previous run already switched .env, use the backup.
const SOURCE_URL = env('NEON_DATABASE_URL') || env('DATABASE_URL')
const TARGET_URL = env('SUPABASE_DATABASE_URL')

if (!SOURCE_URL) fail('No source: DATABASE_URL is not set in .env.')
if (!DRY) {
  if (!TARGET_URL) fail('SUPABASE_DATABASE_URL is not set in .env (see instructions).')
  if (/\[YOUR-|YOUR_PASSWORD|\[PASSWORD\]/i.test(TARGET_URL)) fail('SUPABASE_DATABASE_URL still contains the [YOUR-PASSWORD] placeholder.')
  if (TARGET_URL === SOURCE_URL) fail('Source and target URLs are identical.')
  try { new URL(TARGET_URL) } catch { fail('SUPABASE_DATABASE_URL is not a valid URL. Special characters in the password must be URL-encoded (e.g. @ -> %40).') }
}

function fail(msg) { console.error('✗ ' + msg); process.exit(1) }

// Strip sslmode from the URL and pass SSL explicitly: pg treats sslmode=require as
// verify-full, which rejects Supabase's own-CA certificate.
function makePool(url) {
  const u = new URL(url)
  const local = ['localhost', '127.0.0.1'].includes(u.hostname)
  u.searchParams.delete('sslmode')
  return new pg.Pool({
    connectionString: u.toString(),
    ssl: local ? false : { rejectUnauthorized: false },
    connectionTimeoutMillis: 20000,
    max: 2,
  })
}

const q = (id) => '"' + id.replace(/"/g, '""') + '"'

async function listTables(client) {
  const { rows } = await client.query(
    `SELECT table_name FROM information_schema.tables
     WHERE table_schema = 'public' AND table_type = 'BASE TABLE' ORDER BY table_name`
  )
  return rows.map((r) => r.table_name).filter((t) => !t.startsWith('__drizzle'))
}

async function columnsOf(client, table) {
  const { rows } = await client.query(
    `SELECT column_name FROM information_schema.columns
     WHERE table_schema = 'public' AND table_name = $1 ORDER BY ordinal_position`,
    [table]
  )
  return rows.map((r) => r.column_name)
}

async function count(client, table) {
  return Number((await client.query(`SELECT count(*)::bigint AS n FROM public.${q(table)}`)).rows[0].n)
}

// Parent tables before children, based on the target's foreign keys.
async function fkOrder(client, tables) {
  const { rows } = await client.query(
    `SELECT c.relname AS child, p.relname AS parent
     FROM pg_constraint k
     JOIN pg_class c ON c.oid = k.conrelid JOIN pg_namespace cn ON cn.oid = c.relnamespace
     JOIN pg_class p ON p.oid = k.confrelid
     WHERE k.contype = 'f' AND cn.nspname = 'public'`
  )
  const deps = new Map(tables.map((t) => [t, new Set()]))
  for (const { child, parent } of rows) if (deps.has(child) && child !== parent && deps.has(parent)) deps.get(child).add(parent)
  const out = []
  const seen = new Set()
  const visit = (t, stack = new Set()) => {
    if (seen.has(t)) return
    if (stack.has(t)) throw new Error('Foreign-key cycle at ' + t)
    stack.add(t)
    for (const p of deps.get(t)) visit(p, stack)
    seen.add(t)
    out.push(t)
  }
  tables.forEach((t) => visit(t))
  return out
}

// ---------------------------------------------------------------- source scan
console.log('Source (Neon):     ', mask(SOURCE_URL))
if (TARGET_URL) console.log('Target (Supabase): ', mask(TARGET_URL))

const srcPool = makePool(SOURCE_URL)
const src = await srcPool.connect()
await src.query('BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY') // consistent snapshot
const srcTables = await listTables(src)
const srcCounts = {}
for (const t of srcTables) srcCounts[t] = await count(src, t)
console.log('\nSource tables:')
for (const t of srcTables) console.log(`  ${t.padEnd(24)} ${srcCounts[t]}`)

if (DRY) {
  await src.query('ROLLBACK'); src.release(); await srcPool.end()
  console.log('\nDry run only — nothing written.')
  process.exit(0)
}

// ---------------------------------------------------------------- target schema
const tgtPool = makePool(TARGET_URL)
const tgt = await tgtPool.connect()
const ver = (await tgt.query('select version()')).rows[0].version
console.log('\nConnected to target:', ver.split(',')[0])

console.log('\nCreating schema on Supabase (drizzle-kit push)…')
{
  // drizzle-kit gets the URL with sslmode removed + PGSSLMODE=no-verify for the same reason as above.
  const u = new URL(TARGET_URL); u.searchParams.delete('sslmode')
  execSync('npx drizzle-kit push --force', {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, DATABASE_URL: u.toString(), PGSSLMODE: 'no-verify', NODE_TLS_REJECT_UNAUTHORIZED: '0' },
  })
}

const tgtTables = await listTables(tgt)
const missing = srcTables.filter((t) => !tgtTables.includes(t))
if (missing.length) {
  console.warn(`\n⚠ Tables in Neon but not in lib/db/schema.ts (NOT copied): ${missing.join(', ')}`)
}
const tables = await fkOrder(tgt, srcTables.filter((t) => tgtTables.includes(t)))

const nonEmpty = []
for (const t of tables) if ((await count(tgt, t)) > 0) nonEmpty.push(t)
if (nonEmpty.length && !REPLACE) {
  fail(`Target already has data in: ${nonEmpty.join(', ')}. Re-run with --replace to wipe those tables first.`)
}

// ---------------------------------------------------------------- copy data
console.log('\nCopying data…')
const BATCH = 500
try {
  await tgt.query('BEGIN')
  if (REPLACE && nonEmpty.length) {
    await tgt.query(`TRUNCATE ${tables.map((t) => 'public.' + q(t)).join(', ')} RESTART IDENTITY CASCADE`)
  }
  for (const t of tables) {
    const srcCols = await columnsOf(src, t)
    const tgtCols = await columnsOf(tgt, t)
    const cols = tgtCols.filter((c) => srcCols.includes(c))
    const dropped = srcCols.filter((c) => !tgtCols.includes(c))
    if (dropped.length) console.warn(`  ⚠ ${t}: columns only in Neon, not copied: ${dropped.join(', ')}`)
    const colList = cols.map(q).join(', ')

    // Rows travel as JSON and are rebuilt with the target's own column types,
    // so jsonb, arrays, timestamps etc. round-trip exactly.
    let copied = 0
    for (let offset = 0; ; offset += BATCH) {
      const { rows } = await src.query(
        `SELECT row_to_json(x) AS r FROM (SELECT ${colList} FROM public.${q(t)} ORDER BY ctid LIMIT ${BATCH} OFFSET ${offset}) x`
      )
      if (!rows.length) break
      await tgt.query(
        `INSERT INTO public.${q(t)} (${colList})
         SELECT ${colList} FROM json_populate_recordset(NULL::public.${q(t)}, $1::json)`,
        [JSON.stringify(rows.map((r) => r.r))]
      )
      copied += rows.length
    }

    // Move serial sequences past the copied ids.
    for (const c of cols) {
      const seq = (await tgt.query('SELECT pg_get_serial_sequence($1, $2) AS s', [`public.${q(t)}`, c])).rows[0].s
      if (seq) {
        await tgt.query(
          `SELECT setval($1, COALESCE((SELECT MAX(${q(c)}) FROM public.${q(t)}), 0) + 1, false)`,
          [seq]
        )
      }
    }
    console.log(`  ${t.padEnd(24)} ${copied}`)
  }

  // ------------------------------------------------------------ verify
  const bad = []
  for (const t of tables) {
    const n = await count(tgt, t)
    if (n !== srcCounts[t]) bad.push(`${t}: source ${srcCounts[t]}, target ${n}`)
  }
  if (bad.length) throw new Error('Row counts differ:\n  ' + bad.join('\n  '))

  // Supabase exposes the public schema over its REST API to the (public) anon /
  // publishable key. RLS with no policies blocks that; the app connects as the
  // table owner (postgres), which bypasses RLS, so it is unaffected.
  for (const t of tgtTables) await tgt.query(`ALTER TABLE public.${q(t)} ENABLE ROW LEVEL SECURITY`)

  await tgt.query('COMMIT')
  console.log(`\n✓ Copied ${tables.length} tables; every row count matches Neon.`)
  console.log('✓ Row-level security enabled on all tables (blocks Supabase REST API access).')
} catch (err) {
  await tgt.query('ROLLBACK').catch(() => {})
  console.error('\n✗ Migration failed, Supabase data rolled back (schema may remain):', err.message)
  process.exitCode = 1
} finally {
  await src.query('ROLLBACK').catch(() => {})
  src.release(); tgt.release()
  await srcPool.end(); await tgtPool.end()
}

// ---------------------------------------------------------------- switch .env
if (process.exitCode !== 1 && SWITCH) {
  let text = fs.readFileSync(envPath, 'utf8')
  const eol = text.includes('\r\n') ? '\r\n' : '\n'
  const oldNeon = fileEnv.NEON_DATABASE_URL || fileEnv.DATABASE_URL
  const lines = text.split(/\r?\n/).filter((l) => !/^(DATABASE_URL|NEON_DATABASE_URL)=/.test(l))
  const i = lines.findIndex((l) => /^SUPABASE_DATABASE_URL=/.test(l))
  const add = [`DATABASE_URL=${TARGET_URL}`, `NEON_DATABASE_URL=${oldNeon}`]
  if (i >= 0) lines.splice(i, 0, ...add); else lines.unshift(...add)
  fs.writeFileSync(envPath, lines.join(eol))
  console.log('✓ .env now points DATABASE_URL at Supabase (old Neon URL kept as NEON_DATABASE_URL).')
  console.log('  Restart the dev server to pick it up.')
}
