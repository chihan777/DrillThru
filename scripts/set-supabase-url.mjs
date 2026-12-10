// Prompt (hidden) for the Supabase database password, build the connection URL
// with the password URL-encoded, and save it to .env as SUPABASE_DATABASE_URL.
//
//   node scripts/set-supabase-url.mjs [host]
//
// host defaults to the project's direct host (IPv6). Pass the Session pooler host
// (e.g. aws-0-<region>.pooler.supabase.com) if IPv6 is unavailable.
import fs from 'node:fs'
import path from 'node:path'
import readline from 'node:readline'
import { fileURLToPath } from 'node:url'

const REF = 'lzqcxemtugopvcjdoucy'
const host = process.argv[2] || `db.${REF}.supabase.co`
const user = host.includes('pooler.supabase.com') ? `postgres.${REF}` : 'postgres'

const envPath = path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), '.env')

function ask(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
    rl.question(question, (a) => { rl.close(); resolve(a) })
  })
}

const password = (await ask('Type ONLY the Supabase database password, then press Enter: ')).trim()
// Clear the typed password off the screen.
process.stdout.write('\x1b[1A\x1b[2K')
if (!password) { console.error('✗ No password entered.'); process.exit(1) }

const url = `postgresql://${user}:${encodeURIComponent(password)}@${host}:5432/postgres`
const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/).filter((l) => !/^SUPABASE_DATABASE_URL=/.test(l))
while (lines.length && lines[lines.length - 1] === '') lines.pop()
lines.push(`SUPABASE_DATABASE_URL=${url}`, '')
fs.writeFileSync(envPath, lines.join('\n'))
console.log(`✓ Saved SUPABASE_DATABASE_URL (${user}@${host}) to .env`)
