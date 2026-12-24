import assert from 'node:assert/strict'
import test from 'node:test'
import { getQuoteOption, getQuoteOptions, buildQuotedProject, quoteHref, withQuotePackage } from './quote-options.ts'

test('package updates preserve unrelated query and hash and remove invalid selections', () => {
  assert.equal(withQuotePackage('/contact?source=pricing&package=web-2#contact-form', 'logo-1'), '/contact?source=pricing&package=logo-1#contact-form')
  assert.equal(withQuotePackage('/en/contact?package=web-2', ''), '/en/contact')
  assert.equal(withQuotePackage('/en/contact', 'logo-1'), '/en/contact?package=logo-1')
  assert.equal(withQuotePackage('/en/contact?package=unknown', 'unknown'), '/en/contact')
})

test('package URLs resolve to localized catalogue entries, not arbitrary query text', () => {
  assert.equal(quoteHref('web', 2), '/contact?package=web-2')
  assert.equal(getQuoteOption('web-2', 'tr').price, '₺55.000’den')
  assert.equal(getQuoteOption('web-2', 'en').label, 'Website · Premium')
  assert.equal(getQuoteOption('<script>', 'tr'), undefined)
  assert.equal(quoteHref('unknown', 0), '/contact')
})
test('selected package reaches the inquiry without exceeding the API project limit', () => {
  for (const locale of ['tr', 'en']) for (const option of getQuoteOptions(locale)) {
    const project = buildQuotedProject('x'.repeat(3800), option.id, locale)
    assert.ok(project.startsWith(option.label))
    assert.ok(project.includes(option.price))
    assert.ok(project.length <= 4000)
  }
  assert.equal(buildQuotedProject('Custom inquiry', 'unknown', 'tr'), 'Custom inquiry')
})
