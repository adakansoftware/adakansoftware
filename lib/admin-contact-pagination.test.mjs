/* global Request, Response */
import assert from 'node:assert/strict'
import test from 'node:test'
import { loadTypescript } from './test-support/load-typescript.mjs'

function endpoint(query) {
  return loadTypescript({ overrides: {
    '@/lib/admin-auth': { isAdmin: async () => true },
    '@/lib/neon': { getNeonSql: () => ({ query }) },
    '@/lib/server/admin-contact-data': { decryptContactRequestRow: async row => row },
    '@/lib/server/http': { createRequestId: () => 'test', jsonResponse: (data, options) => Response.json(data, { status: options?.status ?? 200 }) },
  } })('app/api/admin/contact-requests/route.ts').GET
}

test('contact cursor pages preserve timestamp precision and stable ordering', async () => {
  const rows = Array.from({ length: 201 }, (_, i) => ({ id: `00000000-0000-4000-8000-${String(i).padStart(12, '0')}`, name: 'Test', email: 'test@example.com', project: 'test', locale: 'tr', status: 'new', created_at: '2026-11-25T00:00:00.123Z', cursor_created_at: '2026-11-25 00:00:00.123456+00' }))
  const calls = []
  const GET = endpoint(async (sql, parameters) => { calls.push({ sql, parameters }); return calls.length === 1 ? rows : [rows[200]] })
  const first = await (await GET(new Request('https://example.test/api/admin/contact-requests?page=1'))).json()
  assert.equal(first.requests.length, 200)
  assert.ok(first.nextCursor)
  const second = await (await GET(new Request(`https://example.test/api/admin/contact-requests?page=1&cursor=${encodeURIComponent(first.nextCursor)}`))).json()
  assert.equal(second.requests[0].id, rows[200].id)
  assert.equal(second.nextCursor, null)
  assert.match(calls[0].sql, /created_at desc, id desc/i)
  assert.ok(calls[1].parameters.includes('2026-11-25 00:00:00.123456+00'))
  assert.ok(calls[1].parameters.includes(rows[199].id))
})

test('invalid contact cursor is rejected before querying', async () => {
  const GET = endpoint(async () => { throw new Error('Must not query') })
  const response = await GET(new Request('https://example.test/api/admin/contact-requests?page=1&cursor=invalid'))
  assert.equal(response.status, 400)
})
