/* global URL */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { readSitemapEntries, verifySeoDocument } from './seo-document.mjs'
import { ogPages } from '../lib/og-pages.ts'
import { getBlogPostPaths, getBlogPosts } from '../lib/blog-posts.ts'
import { getCaseStudyPaths } from '../lib/case-studies.ts'

const assets = new URL('../.free-worker/assets/', import.meta.url)
test('published guides, projects and packages reference real entities in the same language', async () => {
  const entities = new Map()
  const entries = readSitemapEntries(await readFile(new URL('sitemap.xml', assets), 'utf8'))
  for (const { url } of entries) {
    const path = new URL(url).pathname.slice(1) || 'index'
    const html = await readFile(new URL(path + '.html', assets), 'utf8')
    for (const match of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
      const data = JSON.parse(match[1])
      for (const entity of [data['@graph'] ?? data].flat()) {
        if (entity['@id'] && entity.url === url) entities.set(entity['@id'], entity)
      }
    }
  }
  for (const locale of ['tr', 'en']) {
    const base = 'https://adakansoftware.com' + (locale === 'tr' ? '' : '/en')
    for (const post of getBlogPosts(locale)) {
      const id = base + '/blog/' + post.slug + '#article'
      const service = base + post.relatedService.href + '#service'
      assert.equal(entities.get(id)?.about?.['@id'], service, id)
      assert.ok(entities.get(service)?.subjectOf?.some(ref => ref['@id'] === id), service)
    }
    const web = base + '/services/web-development#service'
    for (const study of getCaseStudyPaths()) {
      const id = base + study[locale] + '#project'
      const key = study.key === 'inci-kuyumculuk' ? 'jewelry-guide' : 'excavation-guide'
      const guide = base + getBlogPostPaths().find(post => post.key === key)[locale] + '#article'
      assert.equal(entities.get(id)?.subjectOf?.['@id'], guide, id)
      assert.ok(entities.get(guide)?.mentions?.some(ref => ref['@id'] === id), guide)
      assert.ok(entities.get(web)?.serviceOutput?.some(ref => ref['@id'] === id), id)
    }
    for (const [service, category] of [[web, 'web'], [base + '/logo#service', 'logo']]) {
      const pricing = base + '/pricing/' + category + '#service'
      assert.equal(entities.get(service)?.isRelatedTo?.['@id'], pricing)
      assert.equal(entities.get(pricing)?.isRelatedTo?.['@id'], service)
    }
  }
})
test('localized feeds cover all articles and sector guides have contextual links', async () => {
  for (const locale of ['tr', 'en']) {
    const prefix = locale === 'tr' ? '' : '/en'
    const feed = locale === 'tr' ? 'feed.xml' : 'feed-en.xml'
    const xml = await readFile(new URL(feed, assets), 'utf8')
    const posts = getBlogPostPaths()
    assert.equal(xml.match(/<entry>/g)?.length, posts.length)
    for (const post of posts) {
      assert.ok(xml.includes(`<id>https://adakansoftware.com${prefix}${post[locale]}</id>`))
    }
    const routes = [...posts, ...getCaseStudyPaths()]
    const path = key => prefix + routes.find(route => route.key === key)[locale]
    async function checkLink(from, to) {
      const html = await readFile(new URL(from.slice(1) + '.html', assets), 'utf8')
      assert.ok(html.includes(`href="https://adakansoftware.com/${feed}"`), from)
      assert.ok(html.includes(`href="${to}"`), `${from} → ${to}`)
    }
    for (const study of getCaseStudyPaths()) {
      const guide = path(study.key === 'inci-kuyumculuk' ? 'jewelry-guide' : 'excavation-guide')
      await checkLink(path(study.key), guide)
      await checkLink(guide, path(study.key))
    }
    await checkLink(prefix + '/pricing/yazilim', path('restaurant-guide'))
    await checkLink(path('restaurant-guide'), prefix + '/demos')
    await checkLink(path('inci-kuyumculuk'), locale === 'tr' ? '/van-yazilim-firmasi' : '/en/van-software-company')
    const excavation = path('salihogullari-hafriyat')
    const visibility = path('search-visibility-guide')
    await checkLink(prefix + '/blog', visibility)
    await checkLink(prefix + '/services/web-development', visibility)
    await checkLink(path('nextjs-seo-performance'), visibility)
    await checkLink(visibility, path('inci-kuyumculuk'))
    await checkLink(visibility, excavation)
    const van = locale === 'tr' ? '/van-yazilim-firmasi' : '/en/van-software-company'
    const istanbul = locale === 'tr' ? '/istanbul-yazilim-sirketi' : '/en/istanbul-software-company'
    for (const [guide, target] of [
      ['corporate-website-cost', prefix + '/pricing/web'],
      ['corporate-website-cost', path('inci-kuyumculuk')],
      ['logo-design-guide', prefix + '/pricing/logo'],
      ['business-automation-guide', prefix + '/pricing/yazilim'],
      ['business-automation-guide', prefix + '/demos'],
      ['custom-software-guide', prefix + '/pricing'],
      ['custom-software-guide', istanbul],
      ['jewelry-guide', van],
      ['dental-guide', prefix + '/demos'],
      ['dental-guide', prefix + '/pricing/web'],
      ['erp-guide', prefix + '/pricing/yazilim'],
      ['crm-guide', prefix + '/pricing/yazilim'],
      ['crm-guide', istanbul],
    ]) {
      const html = await readFile(new URL(path(guide).slice(1) + '.html', assets), 'utf8')
      const article = html.split('id="davet-baslik"')[0].split('<main').at(-1)
      assert.ok(article.includes(`href="${target}"`), `${guide} → ${target}`)
    }
    await checkLink(van, path('inci-kuyumculuk'))
    await checkLink(van, excavation)
    await checkLink(istanbul, prefix + '/pricing/web')
    await checkLink(istanbul, excavation)
    await checkLink(istanbul, path('z-grup-insaat'))
    await checkLink(prefix + '/services/web-development', path('inci-kuyumculuk'))
    await checkLink(prefix + '/services/web-development', excavation)
    await checkLink(prefix + '/services/ui-ux-design', path('inci-kuyumculuk'))
    await checkLink(prefix + '/services/business-automation', path('custom-software-guide'))
    for (const service of ['software-development', 'web-application-development']) {
      await checkLink(prefix + '/services/' + service, prefix + '/approach')
    }
    await checkLink(excavation, locale === 'tr' ? '/van-yazilim-firmasi' : '/en/van-software-company')
    await checkLink(excavation, locale === 'tr' ? '/istanbul-yazilim-sirketi' : '/en/istanbul-software-company')
  }
})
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
    for (const image of entry.images) {
      if (new URL(image).origin !== new URL(entry.url).origin) continue
      const file = new URL(new URL(image).pathname.slice(1), assets)
      assert.ok((await readFile(file)).length > 0, image)
    }
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? ''
    assert.match(main, /<h1\b/i, `Missing server-rendered heading on ${path}`)
    assert.doesNotMatch(main, /Yükleniyor · Loading/, path)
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

test('crawler files publish sitemap, protected path exclusions and valid localized links', async () => {
  const robots = await readFile(new URL('robots.txt', assets), 'utf8')
  for (const line of ['User-Agent: *', 'Allow: /', 'Disallow: /api/', 'Disallow: /admin', 'Disallow: /en/admin', 'Sitemap: https://adakansoftware.com/sitemap.xml']) {
    assert.ok(robots.split(/\r?\n/).includes(line), line)
  }
  const urls = new Set(readSitemapEntries(await readFile(new URL('sitemap.xml', assets), 'utf8')).map(entry => new URL(entry.url).href))
  const index = await readFile(new URL('llms.txt', assets), 'utf8')
  const pairs = index.split('\n').filter(line => line.startsWith('- ['))
  assert.ok(pairs.length > 0)
  for (const line of pairs) {
    const links = [...line.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map(match => new URL(match[1]))
    assert.equal(links.length, 2, line)
    assert.match(links[1].pathname, /^\/en(?:\/|$)/)
    for (const link of links) assert.ok(urls.has(link.href), link.href)
  }
})
