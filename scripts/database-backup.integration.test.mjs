/* global process */
import assert from 'node:assert/strict'
import test from 'node:test'
import { randomBytes } from 'node:crypto'
import { createServer } from 'node:net'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { mkdir, mkdtemp, readFile, writeFile, realpath, rm } from 'node:fs/promises'
import { resolve, join, sep } from 'node:path'
import { encryptBackup, runPg } from './database-backup.mjs'

test('encrypted PostgreSQL dump restores into an isolated cluster with fixture rows intact', { timeout: 180_000 }, async () => {
  // Never load .dev.vars or use DATABASE_URL. Both clusters belong to this test.
  const root = resolve('.data/backup-tests')
  await mkdir(root, { recursive: true })
  const temporary = await mkdtemp(join(root, 'test-'))
  const directory = join(temporary, 'database')
  const passwordFile = join(temporary, 'password')
  const password = randomBytes(32).toString('base64url')
  const key = randomBytes(32)
  let started = false
  const listener = createServer()
  await new Promise((resolvePort, reject) => { listener.once('error', reject); listener.listen(0, '127.0.0.1', resolvePort) })
  const port = listener.address().port
  await new Promise(resolveClose => listener.close(resolveClose))
  const environment = { PGHOST: '127.0.0.1', PGPORT: String(port), PGUSER: 'backup_test', PGPASSWORD: password, PGDATABASE: 'postgres', PGSSLMODE: 'disable', PGCONNECT_TIMEOUT: '10' }
  try {
    await writeFile(passwordFile, password, { flag: 'wx', mode: 0o600 })
    await runPg('initdb', ['-D', directory, '-U', 'backup_test', '--auth=scram-sha-256', '--pwfile', passwordFile, '--encoding=UTF8', '--locale=C'], environment)
    // The fixture uses loopback TCP only. Do not depend on a writable system socket directory.
    await writeFile(join(directory, 'postgresql.auto.conf'), "\nunix_socket_directories = ''\n", { flag: 'a' })
    await runPg('pg_ctl', ['-D', directory, '-l', join(temporary, 'server.log'), '-o', `-h 127.0.0.1 -p ${port}`, '-w', 'start'], environment)
    started = true
    await runPg('psql', ['-X', '--no-password', '--set=ON_ERROR_STOP=1'], environment, await readFile('neon/schema.sql'))
    await runPg('psql', ['-X', '--no-password', '--set=ON_ERROR_STOP=1', '--command', "insert into contact_requests (name, email, project, locale) values ('Backup fixture', 'test@example.com', 'Synthetic recovery test', 'tr')"], environment)
    const dump = await runPg('pg_dump', ['--format=custom', '--no-owner', '--no-acl', '--no-password'], environment)
    assert.equal(dump.subarray(0, 5).toString(), 'PGDMP')
    const file = join(temporary, 'fixture.pgdump.enc')
    await writeFile(file, encryptBackup(dump, key), { flag: 'wx', mode: 0o600 })
    dump.fill(0)
    const { stdout } = await promisify(execFile)(process.execPath, ['scripts/verify-database-backup.mjs', file], {
      env: { ...process.env, DATABASE_URL: '', BACKUP_ENCRYPTION_KEY: key.toString('base64url') },
      windowsHide: true, timeout: 120_000,
    })
    const result = JSON.parse(stdout.trim())
    assert.equal(result.restore, 'passed')
    assert.equal(result.destination, 'isolated-local-postgresql')
    assert.deepEqual(result.tables, { projects: 0, logo_works: 0, contact_requests: 1, contact_deletion_audits: 0, security_rate_limits: 0, admin_sessions: 0 })
  } finally {
    key.fill(0)
    if (started) await runPg('pg_ctl', ['-D', directory, '-m', 'immediate', '-w', 'stop'], environment)
    const actualRoot = await realpath(root)
    const actualTemporary = await realpath(temporary)
    assert.ok(actualTemporary.startsWith(actualRoot + sep), 'Refusing cleanup outside backup-tests')
    await rm(actualTemporary, { recursive: true, force: true })
  }
})
