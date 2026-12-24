/* global console, process */
import { randomBytes } from 'node:crypto'
import { createServer } from 'node:net'
import { mkdir, mkdtemp, readFile, writeFile, rm, realpath } from 'node:fs/promises'
import { resolve, join, sep } from 'node:path'
import { backupKey, decryptBackup, runPg } from './database-backup.mjs'

// No target URL is accepted. Restoration is restricted to a fresh local cluster.
const file = process.argv[2]
if (!file) throw new Error('Provide an encrypted backup path')
const plaintext = decryptBackup(await readFile(file), backupKey())
const root = resolve('.data/restore-checks')
await mkdir(root, { recursive: true })
const temporary = await mkdtemp(join(root, 'check-'))
const dataDirectory = join(temporary, 'database')
const password = randomBytes(32).toString('base64url')
const passwordFile = join(temporary, 'password')
await writeFile(passwordFile, password, { flag: 'wx', mode: 0o600 })
const portServer = createServer()
await new Promise(resolvePort => portServer.listen(0, '127.0.0.1', resolvePort))
const port = portServer.address().port
await new Promise(resolveClose => portServer.close(resolveClose))
const environment = { PGHOST: '127.0.0.1', PGPORT: String(port), PGUSER: 'backup_verifier', PGPASSWORD: password,
  PGDATABASE: 'postgres', PGSSLMODE: 'disable', PGCONNECT_TIMEOUT: '10', PGTZ: 'UTC' }
let started = false
async function cleanup() {
  const resolvedRoot = await realpath(root)
  const resolvedTemporary = await realpath(temporary)
  if (!resolvedTemporary.startsWith(resolvedRoot + sep)) throw new Error('Refusing cleanup outside restore-checks')
  await rm(resolvedTemporary, { recursive: true, force: true })
}
try {
  await runPg('initdb', ['-D', dataDirectory, '-U', 'backup_verifier', '--auth=scram-sha-256', '--pwfile', passwordFile, '--encoding=UTF8', '--locale=C'], environment)
  // This temporary cluster accepts loopback TCP only, including on Linux CI runners.
  await writeFile(join(dataDirectory, 'postgresql.auto.conf'), "\nunix_socket_directories = ''\n", { flag: 'a' })
  await runPg('pg_ctl', ['-D', dataDirectory, '-l', join(temporary, 'server.log'), '-o', `-h 127.0.0.1 -p ${port}`, '-w', 'start'], environment)
  started = true
  await runPg('createdb', ['--no-password', 'restore_verification'], environment)
  const local = { ...environment, PGDATABASE: 'restore_verification' }
  await runPg('pg_restore', ['--no-password', '--no-owner', '--no-acl', '--single-transaction', '--dbname=restore_verification'], local, plaintext)
  const tables = ['projects', 'logo_works', 'contact_requests', 'contact_deletion_audits', 'security_rate_limits', 'admin_sessions']
  const counts = {}
  for (const table of tables) {
    const output = await runPg('psql', ['-X', '--no-password', '--tuples-only', '--no-align', '--set=ON_ERROR_STOP=1', '--command', `SELECT count(*) FROM public.${table}`], local)
    const count = Number(output.toString().trim())
    if (!Number.isSafeInteger(count) || count < 0) throw new Error('Restored row count is invalid')
    counts[table] = count
  }
  console.log(JSON.stringify({ restore: 'passed', destination: 'isolated-local-postgresql', tables: counts }))
} finally {
  plaintext.fill(0)
  // Stop before cleanup, and refuse to delete outside the dedicated workspace.
  if (started) await runPg('pg_ctl', ['-D', dataDirectory, '-m', 'immediate', '-w', 'stop'], environment)
  await cleanup()
}
