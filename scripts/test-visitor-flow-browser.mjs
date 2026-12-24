/* global process, console, document, innerWidth, scrollY */
import assert from 'node:assert/strict'
import { URL } from 'node:url'
import { chromium, expect } from '@playwright/test'

const origin = process.env.SMOKE_BASE_URL ?? 'https://adakansoftware.com'
const browser = await chromium.launch({ ...(process.platform === 'win32' ? { channel: process.env.SMOKE_BROWSER_CHANNEL ?? 'msedge' } : {}), headless: true })
const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
await page.route('**/api/contact', route => route.abort())
try {
  await page.goto(origin)
  await page.locator('#projects').waitFor({ state: 'visible' })
  await page.evaluate(() => document.fonts.ready.then(() => true))
  const layout = await page.evaluate(() => {
    const y = selector => document.querySelector(selector).getBoundingClientRect().top + scrollY
    return { projects: y('#projects'), services: y('#services'), showcase: y('section.stage') }
  })
  assert.ok(layout.projects < layout.services, 'Selected projects should precede services')
  assert.ok(layout.services < layout.showcase, 'Services should precede the showcase')
  for (const locale of ['tr', 'en']) {
    const prefix = locale === 'tr' ? '' : '/en'
    await page.goto(`${origin}${prefix}/pricing/web`)
    const heading = locale === 'tr' ? 'Web siteleri' : 'Websites'
    assert.equal(await page.getByRole('heading', { name: heading, exact: true }).count(), 1)
    const priceY = await page.locator('.studio-price').first().evaluate(node => node.getBoundingClientRect().top + scrollY)
    assert.ok(priceY < 844, `First price should fit within one mobile screen: ${priceY}`)
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    await page.locator('.studio-price-card').filter({ has: page.getByRole('heading', { name: 'Premium', exact: true }) }).getByRole('link').click()
    await page.waitForURL(`**${prefix}/contact?package=web-2`)
    const selected = page.locator('#contact-package')
    await expect(selected).toHaveValue('web-2')
    await page.locator('#contact-project').fill('Visitor flow test; not submitted')
    await selected.selectOption('logo-1')
    assert.equal(await page.locator('#contact-project').inputValue(), 'Visitor flow test; not submitted')
    await page.waitForURL(`**${prefix}/contact?package=logo-1`)
    await expect(page.locator('.studio-language')).toHaveAttribute('href', `${locale === 'tr' ? '/en' : ''}/contact?package=logo-1`)
    await page.reload()
    await expect(page.locator('#contact-package')).toHaveValue('logo-1')
    await page.locator('.studio-language').click()
    await page.waitForURL(`**${locale === 'tr' ? '/en' : ''}/contact?package=logo-1`)
    await expect(page.locator('#contact-package')).toHaveValue('logo-1')
    await page.locator('#contact-package').selectOption('')
    assert.equal(new URL(page.url()).searchParams.has('package'), false)
    await page.reload()
    await expect(page.locator('#contact-package')).toHaveValue('')
    await page.goto(`${origin}${prefix}/contact?package=not-a-package`)
    await expect(page.locator('#contact-package')).toHaveValue('')
    console.log(`${locale}: pricing, package transfer, reload, language switch and selection reset passed`)
  }
  await page.goto(`${origin}/projects/z-grup-insaat`)
  assert.equal(await page.locator('main').count(), 1)
  console.log('Home ordering and case-study landmark passed; no contact request sent')
} finally {
  await browser.close()
}
