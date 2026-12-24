/* global URL */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { readSitemapEntries, verifySeoDocument } from './seo-document.mjs'
import { ogPages } from '../lib/og-pages.ts'

const assets = new URL('../.free-worker/assets/', import.meta.url)
test('all registered preview images are valid 1200 by 630 PNG assets', async () => {
  for (const key of Object.keys(ogPages)) {
    for (const locale of ['tr', 'en']) {
      const bytes = await readFile(new URL(`og-static/${key}-${locale}.png`, assets))
      assert.equal(bytes.subarray(1, 4).toString(), 'PNG')
      assert.equal(bytes.readUInt32BE(16), 1200)
      assert.equal(bytes.readUInt32BE(20), 630)
    }
  }
})
test('every sitemap page has correct canonical, indexing, alternates and schema before upload', async () => {
  const entries = readSitemapEntries(await readFile(new URL('sitemap.xml', assets), 'utf8'))
  assert.ok(entries.length > 0)
  for (const entry of entries) {
    const path = new URL(entry.url).pathname
    const html = await readFile(new URL(path === '/' ? 'index.html' : `${path.slice(1)}.html`, assets), 'utf8')
    verifySeoDocument(html, entry)
  }
})
test('static HTML retains Turkish and English language, metadata, and JSON-LD', async () => {
  for (const [path, locale] of [['index.html', 'tr'], ['en.html', 'en'], ['en/services.html', 'en']]) {
    const html = await readFile(new URL(path, assets), 'utf8')
    assert.match(html, new RegExp(`<html[^>]*lang="${locale}"`))
    assert.match(html, /rel="canonical"/)
    assert.match(html, /hrefLang="en"/i)
    assert.match(html, /application\/ld\+json/)
    assert.doesNotMatch(html, /nonce="[^"]+"/)
  }
})
test('static admin shell never publishes server configured identity', async () => {
  const html = await readFile(new URL('admin.html', assets), 'utf8')
  assert.doesNotMatch(html, /static-export-secret-identity@example\.invalid/)
  assert.match(html, /Yönetici/)
})
