/* global AbortSignal, console, fetch, process, setTimeout, URL */
import { readSitemapEntries, verifySeoDocument } from './seo-document.mjs'

const origin = (process.env.LIVE_SITE_ORIGIN ?? "https://adakansoftware.com").replace(/\/$/, "")
const attempts = Number(process.env.LIVE_VERIFY_ATTEMPTS ?? 4)
const retryDelayMs = Number(process.env.LIVE_VERIFY_RETRY_DELAY_MS ?? 2_000)

const sleep = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds))

async function fetchWithRetry(url) {
  let lastError

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: { "user-agent": "adakan-live-deploy-verifier/1.0" },
        redirect: "follow",
        signal: AbortSignal.timeout(20_000),
      })

      if (response.ok) return response
      lastError = new Error(`${url} returned ${response.status}`)
      await response.body?.cancel()
    } catch (error) {
      lastError = error
    }

    if (attempt < attempts) await sleep(retryDelayMs * attempt)
  }

  throw lastError
}

const healthResponse = await fetchWithRetry(`${origin}/api/health`)
const health = await healthResponse.json()
if (health.ok !== true || health.status !== "ok") {
  throw new Error(`${origin}/api/health returned an unhealthy payload`)
}

// Static pages and configuration-only health can remain healthy during a DB
// outage. This endpoint reads the published project/logo tables and fails closed.
const contentResponse = await fetchWithRetry(`${origin}/api/public-content`)
const content = await contentResponse.json()
for (const kind of ["projects", "logos"]) {
  for (const locale of ["tr", "en"]) {
    if (!Array.isArray(content?.[kind]?.[locale])) {
      throw new Error(`${origin}/api/public-content returned an invalid collection`)
    }
  }
}

const sitemapResponse = await fetchWithRetry(`${origin}/sitemap.xml`)
const sitemap = await sitemapResponse.text()
const entries = readSitemapEntries(sitemap)
const urls = entries.map(entry => entry.url)
const images = new Set()

if (urls.length === 0) throw new Error("The production sitemap did not contain any URLs")

for (const entry of entries) {
  const { url } = entry
  if (new URL(url).origin !== origin) throw new Error('Sitemap URL is outside the configured origin')
  const response = await fetchWithRetry(url)
  const contentType = response.headers.get("content-type") ?? ""
  if (!contentType.includes("text/html")) {
    throw new Error(`${url} returned an unexpected content type: ${contentType || "missing"}`)
  }

  const html = await response.text()
  if (!html.includes("</html>")) throw new Error(`${url} did not return a complete HTML document`)
  verifySeoDocument(html, entry, response.headers)
  // Only request our own assets. Remote images are checked against the HTML above.
  for (const image of entry.images) if (new URL(image).origin === origin) images.add(image)
}

for (const image of images) {
  const response = await fetchWithRetry(image)
  await response.body?.cancel()
  if (!response.headers.get('content-type')?.startsWith('image/') || response.redirected) {
    throw new Error('Expected a direct image response: ' + image)
  }
}
console.log('Verified sitemap images:', images.size)
console.log(`Live verification passed for ${urls.length} sitemap routes (canonical, indexing, language alternates, headings and schema), health and public database content`)
