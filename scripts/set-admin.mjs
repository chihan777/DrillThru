// Set (or replace) the admin login.
//
//   node scripts/set-admin.mjs <email>
//
// Prompts for the password with hidden input (or reads ADMIN_PASSWORD).
// - If a user with <email> exists, its password is updated.
// - Else, if exactly one user exists, that user's email + password are replaced.
// - Else, a new admin user is created.
// All existing sessions for that user are revoked.
import fs from 'node:fs'
import path from 'node:path'
import readline from 'node:readline'
import { randomUUID } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import pg from 'pg'
import { hashPassword } from 'better-auth/crypto'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const envPath = path.join(root, '.env')
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/)
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^"|"$/g, '')
  }
}

const email = (process.argv[2] || '').trim().toLowerCase()
if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
  console.error('Usage: node scripts/set-admin.mjs <email>')
  process.exit(1)
}
if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set (.env).')
  process.exit(1)
}

function askHidden(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true })
    rl._writeToOutput = (s) => {
      if (s.startsWith(question)) rl.output.write(question)
    }
    rl.question(question, (answer) => {
      rl.close()
      process.stdout.write('\n')
      resolve(answer)
    })
  })
}

let password = process.env.ADMIN_PASSWORD
if (!password) {
  password = await askHidden('New admin password: ')
  const confirm = await askHidden('Confirm password: ')
  if (password !== confirm) {
    console.error('Passwords do not match.')
    process.exit(1)
  }
}
if (password.length < 8) {
  console.error('Password must be at least 8 characters.')
  process.exit(1)
}

const url = process.env.DATABASE_URL
const isLocal = /localhost|127\.0\.0\.1/.test(url)
// sslmode is stripped: pg treats sslmode=require as verify-full, which rejects Supabase's own-CA cert.
const connUrl = new URL(url)
connUrl.searchParams.delete('sslmode')
const pool = new pg.Pool({
  connectionString: connUrl.toString(),
  ssl: isLocal ? false : { rejectUnauthorized: false },
  connectionTimeoutMillis: 15000,
})

console.log('Database:', url.replace(/(.*:\/\/).*@/, '$1***@'))

const client = await pool.connect()
try {
  await client.query('BEGIN')
  const hash = await hashPassword(password)
  const now = new Date()

  const users = (await client.query('SELECT id, email FROM "user" ORDER BY "createdAt"')).rows
  let target = users.find((u) => u.email.toLowerCase() === email)
  let action

  if (target) {
    action = 'updated password for existing user'
  } else if (users.length === 1) {
    target = users[0]
    await client.query('UPDATE "user" SET email = $1, "updatedAt" = $2 WHERE id = $3', [email, now, target.id])
    action = `replaced login ${target.email} -> ${email}`
  } else {
    target = { id: randomUUID(), email }
    await client.query(
      'INSERT INTO "user" (id, name, email, "emailVerified", "createdAt", "updatedAt") VALUES ($1, $2, $3, true, $4, $4)',
      [target.id, 'Admin', email, now]
    )
    action = `created new admin user (${users.length} other user(s) left untouched)`
  }

  const updated = await client.query(
    `UPDATE account SET password = $1, "accountId" = $2, "updatedAt" = $3 WHERE "userId" = $2 AND "providerId" = 'credential'`,
    [hash, target.id, now]
  )
  if (updated.rowCount === 0) {
    await client.query(
      `INSERT INTO account (id, "accountId", "providerId", "userId", password, "createdAt", "updatedAt")
       VALUES ($1, $2, 'credential', $2, $3, $4, $4)`,
      [randomUUID(), target.id, hash, now]
    )
  }

  const revoked = await client.query('DELETE FROM session WHERE "userId" = $1', [target.id])
  await client.query('COMMIT')
  console.log(`Done: ${action}. Revoked ${revoked.rowCount} session(s).`)
} catch (err) {
  await client.query('ROLLBACK')
  console.error('Failed:', err.message)
  process.exitCode = 1
} finally {
  client.release()
  await pool.end()
}
