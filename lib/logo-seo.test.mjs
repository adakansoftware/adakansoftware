import assert from 'node:assert/strict'
import test from 'node:test'
import { createRequire } from 'node:module'
import { fileURLToPath, URL } from 'node:url'
import { build } from 'esbuild'
import { loadTypescript } from './test-support/load-typescript.mjs'

const load = loadTypescript()
const { createRouteMetadata } = load('lib/metadata.ts')
const { getServices } = load('lib/site-data.ts')
const { getLogoPageContent } = load('lib/page-content.ts')
const { getLocalSoftwarePage } = load('lib/local-service-page.ts')
const { getBlogPosts, getBlogPostPaths } = load('lib/blog-posts.ts')
const { publicRoutes } = load('lib/public-routes.ts')

test('logo decision guide is substantive, bilingual and registered for discovery', () => {
  for (const locale of ['tr', 'en']) {
    const guide = getBlogPosts(locale).find(post => post.key === 'logo-design-guide')
    assert.ok(guide)
    assert.equal(guide.relatedService.href, '/logo')
    assert.ok(guide.sections.length >= 5)
    assert.ok(guide.sections.flatMap(section => section.paragraphs).join(' ').length >= 1800)
    const paths = getBlogPostPaths().find(post => post.key === guide.key)
    assert.ok(publicRoutes.some(route => route.path === paths.tr && route.llms))
    assert.equal(guide.publishedAt, '2026-11-26')
  }
})

test('logo service is discoverable from home metadata, service links and city pages in both languages', () => {
  for (const locale of ['tr', 'en']) {
    const phrase = locale === 'tr' ? /logo tasarımı/i : /logo design/i
    const home = createRouteMetadata('home', locale, '/')
    assert.match(home.title.absolute, phrase)
    assert.match(home.description, phrase)
    assert.match(getLogoPageContent(locale).header.title, phrase)
    assert.ok(getServices(locale).some(service => service.href === (locale === 'en' ? '/en/logo' : '/logo')))
    for (const city of ['istanbul', 'van']) assert.ok(getLocalSoftwarePage(locale, city).services.some(service => service.href === '/logo'))
  }
})

test('logo page emits a dedicated Service with the correct provider and language URL', async () => {
  const bundle = await build({
    stdin: { contents: "import React from 'react'; import {renderToStaticMarkup} from 'react-dom/server'; import {PageJsonLd} from './components/page-json-ld'; export function render(locale){return renderToStaticMarkup(<PageJsonLd locale={locale} path='/logo'/>)}", resolveDir: fileURLToPath(new URL('../', import.meta.url)), loader: 'tsx' },
    bundle: true, write: false, platform: 'node', format: 'cjs', packages: 'external', jsx: 'automatic',
    plugins: [{ name: 'script-only', setup(builder) {
      builder.onLoad({ filter: /components[\\/]nonce-script\.tsx$/ }, () => ({ contents: "import React from 'react';export function NonceScript({content}){return React.createElement('script',{type:'application/ld+json',dangerouslySetInnerHTML:{__html:content}})}", loader: 'jsx' }))
    } }],
  })
  const compiled = { exports: {} }
  new Function('require', 'module', 'exports', bundle.outputFiles[0].text)(createRequire(import.meta.url), compiled, compiled.exports)
  for (const locale of ['tr', 'en']) {
    const html = compiled.exports.render(locale)
    const schemas = JSON.parse(html.match(/<script[^>]*>(.*?)<\/script>/s)[1])
    const service = schemas.find(schema => schema['@type'] === 'Service')
    const url = `https://adakansoftware.com${locale === 'en' ? '/en' : ''}/logo`
    assert.ok(service)
    assert.equal(service.url, url)
    assert.deepEqual(service.serviceType, [locale === 'tr' ? 'Logo Tasarımı' : 'Logo Design'])
    assert.equal(service.provider['@id'], 'https://adakansoftware.com/#organization')
    assert.equal(schemas.find(schema => schema['@id'] === `${url}#webpage`).mainEntity['@id'], service['@id'])
  }
})
