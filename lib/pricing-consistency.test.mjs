import assert from 'node:assert/strict'
import test from 'node:test'
import { build } from 'esbuild'
import { createRequire } from 'node:module'
import { loadTypescript } from './test-support/load-typescript.mjs'

test('localized package summaries, cards, metadata and service quotes use the same rates', async () => {
  const bundle = await build({ entryPoints: ['components/pricing-section.tsx'], bundle: true, write: false, platform: 'node', format: 'cjs', packages: 'external', jsx: 'automatic' })
  const compiled = { exports: {} }
  new Function('require', 'module', 'exports', bundle.outputFiles[0].text)(createRequire(import.meta.url), compiled, compiled.exports)
  const load = loadTypescript()
  const { pricingRates, startingPrice } = load('lib/pricing-rates.ts')
  const { routeMetadataContent } = load('lib/route-metadata-content.ts')
  const { getServicePage } = load('lib/service-pages.ts')
  for (const locale of ['tr', 'en']) {
    const copy = compiled.exports.pricing[locale]
    for (const [index, category] of ['logo', 'web'].entries()) {
      const group = copy.groups.find(group => group.id === category)
      assert.equal(copy.items[index].price, group.items[0].price)
      for (const [tier, item] of group.items.entries()) assert.equal(item.price, startingPrice(pricingRates[category][tier], locale))
    }
    const starter = startingPrice(pricingRates.web[0], locale).toLowerCase()
    assert.ok(routeMetadataContent.pricingWeb[locale].description.toLowerCase().includes(starter))
    const answers = getServicePage('web-development', locale).faqs.map(faq => faq.answer).join(' ').toLowerCase()
    for (const rate of pricingRates.web) assert.ok(answers.includes(startingPrice(rate, locale).toLowerCase()))
  }
})
