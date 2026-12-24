/* global process, window, Response */
import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { build } from 'esbuild'
import { chromium } from '@playwright/test'
import { secureDocument } from './static-security.mjs'

let browser
before(async () => { browser = await chromium.launch({ headless: true, ...(process.platform === 'win32' ? { channel: process.env.SMOKE_BROWSER_CHANNEL ?? 'msedge' } : {}) }) })
after(async () => { await browser?.close() })

async function mount(page, component, file) {
  const result = await build({
    stdin: { contents: `import React from 'react'; import {createRoot} from 'react-dom/client'; import {${component}} from './${file}'; createRoot(document.getElementById('root')).render(<${component} locale="tr"/>);`, resolveDir: process.cwd(), loader: 'tsx' },
    bundle: true, write: false, platform: 'browser', jsx: 'automatic',
    define: { 'process.env.NODE_ENV': '"production"', 'process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY': '"test-key"' },
    plugins: [{ name: 'next-stubs', setup(builder) {
      builder.onResolve({ filter: /^next\/(script|link|navigation)$/ }, args => ({ path: args.path, namespace: 'stub' }))
      builder.onLoad({ filter: /.*/, namespace: 'stub' }, args => ({ contents: args.path === 'next/navigation' ? 'export function useSearchParams(){return new URLSearchParams(window.location.search)}' : args.path === 'next/script' ? 'export default function Script(){return null}' : 'import React from "react"; export default function Link(p){return React.createElement("a",p)}', resolveDir: process.cwd() }))
    } }],
  })
  await page.addScriptTag({ content: result.outputFiles[0].text })
}

test('saving an inbox record locks selection and editable fields until completion', async () => {
  const page = await browser.newPage()
  page.setDefaultTimeout(5000)
  try {
    await page.setContent('<div id="root"></div>')
    await page.evaluate(() => {
      const rows = ['Alice', 'Bob'].map((name, i) => ({ id: String(i + 1), name, email: `${name}@example.com`, phone: null, project: `${name} project`, locale: 'tr', status: 'new', adminNote: `${name} note`, retentionHold: false, createdAt: null, retentionUntil: null }))
      window.fetch = async (_url, options) => {
        if (!options?.method) return Response.json(String(_url).includes('page=1') ? { requests: rows, nextCursor: null } : rows)
        const body = JSON.parse(options.body)
        await new Promise(resolve => { window.releaseSave = resolve })
        return Response.json({ ...rows.find(row => row.id === body.id), ...body })
      }
    })
    await mount(page, 'AdminContactInbox', 'components/admin/admin-contact-inbox')
    await page.getByRole('button', { name: /Alice/ }).click()
    await page.getByRole('button', { name: 'Talebi güncelle' }).click()
    assert.equal(await page.getByRole('button', { name: /Bob/ }).isDisabled(), true)
    assert.equal(await page.locator('textarea').isDisabled(), true)
    assert.equal(await page.getByRole('button', { name: 'Kapat', exact: true }).isDisabled(), true)
    await page.evaluate(() => window.releaseSave())
    await page.getByText('Kaydedildi.', { exact: true }).waitFor()
    await page.getByRole('button', { name: /Bob/ }).click()
    assert.equal(await page.locator('textarea').inputValue(), 'Bob note')
  } finally { await page.close() }
})

test('inbox can load and search records older than its first page', async () => {
  const page = await browser.newPage()
  page.setDefaultTimeout(5000)
  try {
    await page.setContent('<div id="root"></div>')
    await page.evaluate(() => {
      window.fetch = async url => {
        const older = String(url).includes('cursor=')
        const rows = Array.from({ length: older ? 1 : 200 }, (_, i) => ({ id: String(older ? 201 : i + 1), name: older ? 'Older inquiry' : `Person ${i + 1}`, email: 'test@example.com', phone: null, project: 'Test project', locale: 'tr', status: 'new', adminNote: '', retentionHold: false, createdAt: null, retentionUntil: null }))
        return Response.json({ requests: rows, nextCursor: older ? null : 'next-page' })
      }
    })
    await mount(page, 'AdminContactInbox', 'components/admin/admin-contact-inbox')
    await page.getByRole('button', { name: 'Daha fazla talep yükle' }).click()
    await page.getByLabel('İletişim taleplerinde ara').fill('Older inquiry')
    await page.getByRole('button', { name: /Older inquiry/ }).waitFor()
    assert.equal(await page.getByRole('button', { name: 'Daha fazla talep yükle' }).count(), 0)
  } finally { await page.close() }
})

test('Turnstile recreates its widget for another message and resets after failure', async () => {
  const page = await browser.newPage()
  page.setDefaultTimeout(5000)
  try {
    await page.setContent('<div id="root"></div>')
    await page.evaluate(() => {
      window.widgets = new Map(); window.renders = 0; window.resets = 0
      window.turnstile = {
        render(container, options) { const id = String(++window.renders); container.innerHTML = '<span data-widget>challenge</span>'; window.widgets.set(id, { container, options }); options.callback(`token-${id}`); return id },
        reset(id) { window.resets++; window.widgets.get(id)?.options.callback(`retry-${id}`) },
        remove(id) { const widget = window.widgets.get(id); if (widget) widget.container.innerHTML = ''; window.widgets.delete(id) },
      }
      window.fetch = async () => Response.json({ ok: true, accepted: true })
    })
    await mount(page, 'ContactForm', 'components/contact-form')
    const fill = async () => {
      await page.getByLabel('Ad Soyad', { exact: true }).fill('Test User')
      await page.getByLabel('E-posta', { exact: true }).fill('test@example.com')
      await page.getByLabel('Projen hakkında kısaca yaz', { exact: true }).fill('Test project description')
    }
    await fill()
    await page.getByRole('button', { name: 'Gönder', exact: true }).click()
    await page.getByRole('button', { name: 'Yeni talep gönder' }).click()
    await page.locator('form').waitFor()
    await page.locator('[data-widget]').waitFor({ timeout: 3000 })
    assert.equal(await page.evaluate(() => window.widgets.size), 1)
    assert.equal(await page.evaluate(() => window.renders), 2)
    await page.evaluate(() => { window.fetch = async () => Response.json({ ok: false }, { status: 503 }) })
    await fill()
    await page.getByRole('button', { name: 'Gönder', exact: true }).click()
    await page.getByRole('alert').waitFor()
    assert.equal(await page.evaluate(() => window.resets), 1)
  } finally { await page.close() }
})

test('package query preselects the form and editable selection is included in the mocked inquiry', async () => {
  const page = await browser.newPage()
  try {
    await page.route('https://form.test/**', route => route.fulfill({ contentType: 'text/html', body: '<div id="root"></div>' }))
    await page.goto('https://form.test/contact?package=web-2')
    await page.evaluate(() => {
      window.turnstile = { render(_node, options) { options.callback('test-token'); return 'test-widget' }, reset() {}, remove() {} }
      window.fetch = async (_url, options) => { window.savedInquiry = JSON.parse(options.body); return Response.json({ ok: true, accepted: true }) }
    })
    await mount(page, 'ContactForm', 'components/contact-form')
    await page.getByText('₺55.000’den', { exact: true }).waitFor()
    assert.equal(await page.getByLabel('İlgilendiğiniz paket').inputValue(), 'web-2')
    await page.getByLabel('Projen hakkında kısaca yaz', { exact: true }).fill('A custom project brief')
    await page.getByLabel('İlgilendiğiniz paket').selectOption('logo-1')
    assert.equal(new URL(page.url()).searchParams.get('package'), 'logo-1')
    assert.equal(await page.getByLabel('Projen hakkında kısaca yaz', { exact: true }).inputValue(), 'A custom project brief')
    await page.getByLabel('Ad Soyad', { exact: true }).fill('Test User')
    await page.getByLabel('E-posta', { exact: true }).fill('test@example.com')
    await page.getByRole('button', { name: 'Gönder', exact: true }).click()
    await page.getByRole('status').waitFor()
    assert.match(await page.evaluate(() => window.savedInquiry.project), /^Logo · Standart \(₺7\.500’den\)\n\nA custom project brief$/)
  } finally { await page.close() }
})

test('static CSP displays approved HTTPS image content without allowing external scripts', async () => {
  const page = await browser.newPage()
  page.setDefaultTimeout(5000)
  try {
    const secured = await secureDocument('<html><body><img src="https://images.example.test/cover.svg"></body></html>', async () => { throw new Error('Unexpected script') })
    await page.route('https://review.test/**', route => route.fulfill({ contentType: 'text/html', headers: { 'Content-Security-Policy': secured.csp }, body: secured.html }))
    await page.route('https://images.example.test/**', route => route.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10"/></svg>' }))
    await page.goto('https://review.test/')
    assert.equal(await page.locator('img').evaluate(image => image.naturalWidth), 10)
    assert.doesNotMatch(secured.csp.split(';').find(part => part.trim().startsWith('script-src ')), /https:/)
  } finally { await page.close() }
})
import { URL } from 'node:url'
