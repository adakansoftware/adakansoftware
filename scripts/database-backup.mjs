/* global Buffer, console, process, setTimeout, clearTimeout */
import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto'
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import { pathToFileURL, URL } from 'node:url'

const magic = Buffer.from('ADAKANPG1')

export function encryptBackup(data, key) {
  const nonce = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', key, nonce)
  cipher.setAAD(magic)
  const encrypted = Buffer.concat([cipher.update(data), cipher.final()])
  return Buffer.concat([magic, nonce, cipher.getAuthTag(), encrypted])
}

export function decryptBackup(data, key) {
  if (data.length < magic.length + 28 || !data.subarray(0, magic.length).equals(magic)) throw new Error('Invalid encrypted backup format')
  const decipher = createDecipheriv('aes-256-gcm', key, data.subarray(magic.length, magic.length + 12))
  decipher.setAAD(magic)
  decipher.setAuthTag(data.subarray(magic.length + 12, magic.length + 28))
  return Buffer.concat([decipher.update(data.subarray(magic.length + 28)), decipher.final()])
}

export function databaseEnvironment(connection) {
  const url = new URL(connection)
  if (!['postgres:', 'postgresql:'].includes(url.protocol) || !url.hostname || !url.pathname.slice(1)) throw new Error('Invalid database configuration')
  const host = url.hostname.endsWith('.neon.tech') ? url.hostname.replace('-pooler.', '.') : url.hostname
  return { PGHOST: host, PGPORT: url.port || '5432', PGDATABASE: decodeURIComponent(url.pathname.slice(1)),
    PGUSER: decodeURIComponent(url.username), PGPASSWORD: decodeURIComponent(url.password), PGSSLMODE: 'require', PGCONNECT_TIMEOUT: '15' }
}

export function backupKey() {
  const encoded = process.env.BACKUP_ENCRYPTION_KEY ?? ''
  const key = Buffer.from(encoded, 'base64url')
  if (!/^[A-Za-z0-9_-]{43}$/.test(encoded) || key.length !== 32) throw new Error('BACKUP_ENCRYPTION_KEY must be a 32-byte base64url key')
  return key
}

export function runPg(name, args, environment, input) {
  const local = resolve('.data/postgres-tools/pgsql/bin')
  const directory = process.env.PG_BIN || (existsSync(local) ? local : '')
  const executable = directory ? join(directory, name + (process.platform === 'win32' ? '.exe' : '')) : name
  return new Promise((resolveResult, reject) => {
    const child = spawn(executable, args, { env: { ...process.env, ...environment }, windowsHide: true, stdio: ['pipe', 'pipe', 'pipe'] })
    const chunks = []
    let size = 0
    let failure
    const timer = setTimeout(() => { failure = new Error(`${name} timed out`); child.kill() }, 120_000)
    child.stdout.on('data', chunk => {
      size += chunk.length
      if (size > 64 * 1024 * 1024) { failure = new Error(`${name} exceeded the 64 MiB backup limit`); child.kill() }
      else chunks.push(chunk)
    })
    // SQL errors may contain private row values. Never echo tool stderr.
    child.stderr.resume()
    child.stdin.on('error', () => {})
    // On Windows the detached postgres server can inherit pg_ctl's pipe handles.
    // pg_ctl -w has already confirmed readiness when it exits; do not wait for
    // the long-lived server to close those inherited handles.
    child.on('exit', () => {
      if (name === 'pg_ctl') {
        child.stdin.destroy()
        child.stdout.destroy()
        child.stderr.destroy()
      }
    })
    child.on('error', () => { clearTimeout(timer); reject(new Error(`${name} could not start; check PG_BIN`)) })
    child.on('close', code => {
      clearTimeout(timer)
      if (failure || code !== 0) reject(failure ?? new Error(`${name} failed (exit ${code})`))
      else resolveResult(Buffer.concat(chunks))
    })
    child.stdin.end(input)
  })
}

export async function createDatabaseBackup() {
  const key = backupKey()
  const environment = databaseEnvironment(process.env.DATABASE_URL ?? '')
  const dump = await runPg('pg_dump', ['--format=custom', '--no-owner', '--no-acl', '--no-password', '--lock-wait-timeout=10000'], environment)
  if (dump.subarray(0, 5).toString() !== 'PGDMP') throw new Error('PostgreSQL did not return a custom-format backup')
  const directory = resolve('.data/backups')
  await mkdir(directory, { recursive: true })
  const file = join(directory, `${new Date().toISOString().replaceAll(':', '-')}-${randomBytes(4).toString('hex')}.pgdump.enc`)
  await writeFile(file, encryptBackup(dump, key), { flag: 'wx', mode: 0o600 })
  dump.fill(0)
  return file
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { console.log(`Encrypted backup created: ${await createDatabaseBackup()}`) }
  catch (error) { console.error(error.message); process.exitCode = 1 }
}
