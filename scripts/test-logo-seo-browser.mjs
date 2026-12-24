/* global document, innerWidth, console, fetch, process, URL */
import assert from 'node:assert/strict'
import { chromium } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
import { createHash } from 'node:crypto'

const origin = (process.env.SMOKE_BASE_URL ?? 'https://adakansoftware.com').replace(/\/$/, '')
const canonicalOrigin = (process.env.SEO_CANONICAL_ORIGIN ?? 'https://adakansoftware.com').replace(/\/$/, '')
await mkdir('.data', { recursive: true })
const browser = await chromium.launch({ ...(process.platform === 'win32' ? { channel: process.env.SMOKE_BROWSER_CHANNEL ?? 'msedge' } : {}), headless: true })
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } })
const slugs = { tr: 'logo-tasarimi-secim-ve-teslim-rehberi', en: 'logo-design-selection-and-delivery-guide' }
const schemas = () => page.locator('script[type="application/ld+json"]').evaluateAll(nodes => nodes.flatMap(node => {
  const data = JSON.parse(node.textContent)
  return Array.isArray(data) ? data : data['@graph'] ?? [data]
}))
async function checkPreview(url, expectedAsset) {
  const target = new URL(url)
  const response = await fetch(`${origin}${target.pathname}${target.search}`)
  assert.equal(response.status, 200)
  assert.match(response.headers.get('content-type'), /image\/png/)
  const bytes = new Uint8Array(await response.arrayBuffer())
  assert.deepEqual([...bytes.slice(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10])
  const expected = await fetch(`${origin}/og-static/${expectedAsset}.png`)
  assert.equal(expected.status, 200)
  const hash = value => createHash('sha256').update(value).digest('hex')
  assert.equal(hash(bytes), hash(new Uint8Array(await expected.arrayBuffer())), 'Preview must use its page-specific image')
}
try {
  for (const locale of ['tr', 'en']) {
    const prefix = locale === 'en' ? '/en' : ''
    const guidePath = `${prefix}/blog/${slugs[locale]}`
    assert.equal((await page.goto(`${origin}${prefix}/logo`)).status(), 200)
    assert.equal(await page.locator('h1').count(), 1)
    const data = await schemas()
    assert.equal(data.find(item => item['@type'] === 'Service').url, `${canonicalOrigin}${prefix}/logo`)
    const faq = data.find(item => item['@type'] === 'FAQPage')
    assert.equal(faq.mainEntity.length, 5)
    for (const question of faq.mainEntity) {
      const details = page.locator('details').filter({ has: page.locator('summary', { hasText: question.name }) })
      assert.equal(await details.count(), 1)
      await details.locator('summary').click()
      assert.equal(await details.locator('p').innerText(), question.acceptedAnswer.text)
    }
    assert.ok(await page.locator(`a[href="${guidePath}"]`).count())
    assert.ok(await page.locator(`a[href="${prefix}/pricing/logo"]`).count())
    assert.ok(await page.getByRole('listitem').filter({ hasText: locale === 'tr' ? '3 revizyon turu' : '3 revision rounds' }).count())
    await page.setViewportSize({ width: 390, height: 844 })
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    if (locale === 'tr') {
      await page.getByRole('heading', { name: "Brief'ten teslim dosyalarına" }).scrollIntoViewIfNeeded()
      await page.screenshot({ path: '.data/logo-expanded-mobile.png' })
    }
    assert.equal((await page.goto(`${origin}${guidePath}`)).status(), 200)
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), `${canonicalOrigin}${guidePath}`)
    const article = (await schemas()).find(item => item['@type'] === 'Article' || item['@type'] === 'BlogPosting')
    assert.ok(article.datePublished.startsWith('2026-11-26'))
    await checkPreview(article.image, `logo-guide-${locale}`)
    await checkPreview(await page.locator('meta[property="og:image"]').getAttribute('content'), `logo-guide-${locale}`)
    assert.ok(await page.locator(`a[href="${prefix}/logo"]`).count())
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    const otherLocale = locale === 'tr' ? 'en' : 'tr'
    const otherPath = `${otherLocale === 'en' ? '/en' : ''}/blog/${slugs[otherLocale]}`
    assert.equal(await page.locator(`link[rel="alternate"][hreflang="${otherLocale}"]`).getAttribute('href'), `${canonicalOrigin}${otherPath}`)
    assert.equal((await page.goto(`${origin}${prefix}/pricing/logo`)).status(), 200)
    assert.ok(await page.locator(`a[href="${guidePath}"]`).count())
    await checkPreview(await page.locator('meta[property="og:image"]').getAttribute('content'), `pricing-logo-${locale}`)
    console.log(`${locale}: service/FAQ schema, visible answers, package scope, guide metadata, preview images, links and mobile width passed`)
    await page.setViewportSize({ width: 1440, height: 1000 })
  }
  const sitemap = await (await fetch(`${origin}/sitemap.xml`)).text()
  for (const slug of Object.values(slugs)) assert.ok(sitemap.includes(slug))
  console.log('Both guide URLs are in sitemap')
} finally {
  await browser.close()
}
