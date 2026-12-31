/* global process, Headers */
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { spawn } from 'node:child_process'
import test from 'node:test'
import { verifySeoDocument, readSitemapEntries } from './seo-document.mjs'

function fixture(origin) {
  const url = `${origin}/`
  const alternates = { tr: url, en: `${origin}/en`, 'x-default': url }
  const links = Object.entries(alternates).map(([lang, href]) => `<link rel="alternate" hreflang="${lang}" href="${href}"/>`).join('')
  const html = `<html lang="tr"><head><title>Test</title><meta name="description" content="Description"/><link rel="canonical" href="${url}"/>${links}<script type="application/ld+json">${JSON.stringify({ '@type': 'WebPage', url })}</script></head><body><h1>Test</h1></body></html>`
  return { html, entry: { url, alternates }, links }
}

test('sitemap images must be unique and present in the rendered page', () => {
  const { html, entry } = fixture('https://example.com')
  const image = 'https://example.com/demo.webp'
  const [parsed] = readSitemapEntries(`<url><loc>${entry.url}</loc><image:image><image:loc>${image}</image:loc></image:image></url>`)
  assert.deepEqual(parsed.images, [image])
  const page = html.replace('</body>', '<img src="/demo.webp" alt="Demo"/></body>')
  verifySeoDocument(page, { ...entry, images: [image] })
  assert.throws(() => verifySeoDocument(html, { ...entry, images: [image] }), /missing from page/)
  assert.throws(() => verifySeoDocument(page, { ...entry, images: [image, image] }), /Duplicate/)
  const cdn = 'https://media.example.com/project.webp?size=900&lang=en'
  verifySeoDocument(page.replace('/demo.webp', cdn.replace('&', '&amp;')), { ...entry, images: [cdn] })
  const insecure = cdn.replace('https:', 'http:')
  assert.throws(() => verifySeoDocument(page.replace('/demo.webp', insecure), { ...entry, images: [insecure] }), /Invalid image URL/)
})

test('SEO verification rejects successful HTML with broken search metadata', () => {
  const { html, entry } = fixture('https://example.com')
  verifySeoDocument(html, entry)
  const broken = [
    html.replace('rel="canonical"', 'rel="missing"'),
    html.replace('href="https://example.com/"', 'href="https://example.com/wrong"'),
    html.replace('</head>', '<meta name="robots" content="noindex,follow"/></head>'),
    html.replace('hreflang="en"', 'hreflang="fr"'),
    html.replace('lang="tr"', 'lang="en"'),
    html.replace('WebPage', 'Thing'),
    html.replace('<h1>Test</h1>', ''),
    html.replace('application/ld+json', 'text/plain'),
    html.replace('"@type":', 'invalid:'),
  ]
  for (const document of broken) assert.throws(() => verifySeoDocument(document, entry))
  assert.throws(() => verifySeoDocument(html, entry, new Headers({ 'x-robots-tag': 'noindex' })))
})

test('sitemap parser keeps reciprocal language URLs and decodes query entities', () => {
  const entries = readSitemapEntries('<urlset><url><loc>https://example.com/</loc><xhtml:link rel="alternate" hreflang="en" href="https://example.com/en?a=1&amp;b=2"/></url></urlset>')
  assert.equal(entries[0].alternates.en, 'https://example.com/en?a=1&b=2')
})

test('live verification fails on unavailable or malformed public database content', async () => {
  let contentStatus = 503
  let content = { ok: false }
  const server = createServer((request, response) => {
    if (request.url === '/api/health') return response.end(JSON.stringify({ ok: true, status: 'ok' }))
    if (request.url === '/api/public-content') {
      response.writeHead(contentStatus, { 'Content-Type': 'application/json' })
      return response.end(JSON.stringify(content))
    }
    const { html, links, entry } = fixture(`http://127.0.0.1:${server.address().port}`)
    if (request.url === '/sitemap.xml') return response.end(`<urlset><url><loc>${entry.url}</loc>${links.replaceAll('<link ', '<xhtml:link ')}</url></urlset>`)
    response.writeHead(200, { 'Content-Type': 'text/html' })
    response.end(html)
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const run = () => new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['scripts/verify-live-site.mjs'], {
      env: { ...process.env, LIVE_SITE_ORIGIN: `http://127.0.0.1:${server.address().port}`, LIVE_VERIFY_ATTEMPTS: '1', LIVE_VERIFY_RETRY_DELAY_MS: '0' },
      stdio: 'ignore',
    })
    child.on('error', reject)
    child.on('exit', code => resolve(code))
  })
  try {
    assert.notEqual(await run(), 0, 'DB error must fail monitoring even when static pages are healthy')
    contentStatus = 200
    assert.notEqual(await run(), 0, 'invalid snapshot must fail monitoring')
    content = { projects: { tr: [], en: [] }, logos: { tr: [], en: [] } }
    assert.equal(await run(), 0, 'valid empty collections remain supported')
  } finally {
    await new Promise(resolve => server.close(resolve))
  }
})
