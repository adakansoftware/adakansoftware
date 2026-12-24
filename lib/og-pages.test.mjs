import assert from 'node:assert/strict'
import test from 'node:test'
import { loadTypescript } from './test-support/load-typescript.mjs'
const load = loadTypescript()
const { publicRoutes } = load('lib/public-routes.ts')
const { ogPages, getOgPageKey } = load('lib/og-pages.ts')
test('every registered route has a distinct bilingual preview without homepage fallback', () => {
  const keys = new Set()
  for (const route of publicRoutes) {
    const key = getOgPageKey(route.path.slice(1) || 'home')
    assert.ok(!keys.has(key), route.path)
    keys.add(key)
    for (const locale of ['tr', 'en']) {
      assert.equal(getOgPageKey((route.localizedPaths?.[locale] ?? route.path).slice(1) || 'home'), key)
      assert.ok(ogPages[key][locale].length > 0)
    }
  }
  assert.equal(getOgPageKey('__proto__'), 'home')
  assert.equal(getOgPageKey('../../private'), 'home')
})
