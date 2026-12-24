import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
import test from 'node:test'
import { encryptBackup, decryptBackup, databaseEnvironment } from './database-backup.mjs'

test('encrypted backups round-trip and reject modification or wrong keys', () => {
  const key = randomBytes(32)
  const data = randomBytes(1024)
  const encrypted = encryptBackup(data, key)
  assert.deepEqual(decryptBackup(encrypted, key), data)
  assert.notDeepEqual(encrypted, encryptBackup(data, key))
  assert.throws(() => decryptBackup(encrypted, randomBytes(32)))
  encrypted[30] ^= 1
  assert.throws(() => decryptBackup(encrypted, key))
  assert.throws(() => decryptBackup(encrypted.subarray(0, 10), key))
})

test('database credentials stay in environment and use direct Neon connection', () => {
  const env = databaseEnvironment('postgresql://user:test-only-password@ep-example-pooler.eu-central-1.aws.neon.tech/app?sslmode=require')
  assert.equal(env.PGHOST, 'ep-example.eu-central-1.aws.neon.tech')
  assert.equal(env.PGDATABASE, 'app')
  assert.equal(env.PGSSLMODE, 'require')
  assert.equal(env.PGPASSWORD, 'test-only-password')
  assert.throws(() => databaseEnvironment('https://example.com'))
})
