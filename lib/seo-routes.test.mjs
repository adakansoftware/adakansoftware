import { generatedRoutes } from "./generated-route-data.ts"
/* global URL */
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import test from "node:test"

import { buildLlmsText, buildRobotsPolicy, buildSitemapEntries, publicRoutes } from "./public-routes.ts"
import { getBlogPostPaths } from "./blog-posts.ts"

const baseUrl = "https://adakansoftware.com"

test("publishes a standard security contact for responsible disclosure", () => {
  const securityContactPath = "public/.well-known/security.txt"
  assert.equal(existsSync(securityContactPath), true)

  const securityContact = readFileSync(securityContactPath, "utf8")
  assert.match(securityContact, /^Contact: mailto:info@adakansoftware\.com$/m)
  assert.match(securityContact, /^Canonical: https:\/\/adakansoftware\.com\/\.well-known\/security\.txt$/m)
  assert.match(securityContact, /^Preferred-Languages: tr, en$/m)
  assert.match(securityContact, /^Expires: 2027-09-27T00:00:00\.000Z$/m)
})

test("sitemap emits every public locale URL with reciprocal language alternates", () => {
  const portfolio = {
    projects: ["inci", "z-grup-insaat-cover", "sallihogullari-hafriyat-cover"].map(title => ({ title, coverImage: "/projects/" + title + ".png" })),
    logos: ["z-grup", "b", "c", "d", "e"].map(id => ({ logoImage: "/projects/" + id + "-logo.svg" })),
  }
  const entries = buildSitemapEntries(publicRoutes, baseUrl, { tr: portfolio, en: portfolio })

  assert.equal(entries.length, publicRoutes.filter(route => route.indexable !== false).length * 2)
  assert.ok(!entries.some(entry => /\/(careers|testimonials)$/.test(entry.url)))
  assert.ok(entries.some(entry => entry.url === "https://adakansoftware.com/blog"))
  const { images, ...home } = entries[0]
  assert.equal(images.length, 8)
  assert.deepEqual(images, entries.find(entry => entry.url === baseUrl + "/en").images)
  assert.deepEqual(home, {
    url: "https://adakansoftware.com",
    alternates: {
      languages: {
        tr: "https://adakansoftware.com",
        en: "https://adakansoftware.com/en",
        "x-default": "https://adakansoftware.com",
      },
    },
    lastModified: "2026-11-28",
  })

  const projectsEntry = entries.find(entry => entry.url === "https://adakansoftware.com/projects")
  assert.equal(projectsEntry.images.length, 8)
  assert.ok(projectsEntry.images.includes(baseUrl + "/projects/optimized/sallihogullari-hafriyat-cover.avif"))
  assert.ok(projectsEntry.images.includes(baseUrl + "/projects/z-grup-logo.svg"))
  for (const route of ["/about", "/services", "/projects", "/logo", "/demos"]) {
    const tr = entries.find(entry => entry.url === baseUrl + route)
    assert.ok(tr.images.length)
    assert.deepEqual(tr.images, entries.find(entry => entry.url === baseUrl + "/en" + route).images)
  }
})

test("portfolio changes follow locale, card order and unique published images", () => {
  const image = "https://cdn.example.org/cover.webp?w=800&v=2"
  const tr = { projects: [{ title: "Mira Secret", coverImage: "/other.png" }, { title: "New", coverImage: image }, { title: "Copy", coverImage: image }], logos: [] }
  const en = { projects: [{ title: "No artwork" }], logos: [{ logoImage: "/new.svg" }] }
  const pages = buildSitemapEntries(publicRoutes, baseUrl, { tr, en })
  const images = path => pages.find(p => p.url === baseUrl + path).images
  assert.deepEqual(images("/projects"), [baseUrl + "/other.png", image])
  assert.ok(images("").includes(image))
  assert.ok(!images("").includes(baseUrl + "/other.png"))
  assert.deepEqual(images("/en/projects"), [baseUrl + "/new.svg"])
  assert.equal(images("/logo"), undefined)
})

test("sitemap gives every canonical URL an honest modification date without ignored crawl hints", () => {
  const entries = buildSitemapEntries(publicRoutes, baseUrl)
  const urls = entries.map((entry) => entry.url)

  assert.equal(new Set(urls).size, urls.length)
  for (const entry of entries) {
    assert.match(entry.lastModified, /^\d{4}-\d{2}-\d{2}$/)
    // Content revisions use the site's Istanbul calendar date, not UTC midnight.
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date())
    assert.ok(entry.lastModified <= today)
    assert.equal("priority" in entry, false)
    assert.equal("changeFrequency" in entry, false)
  }
})

test("sitemap publishes localized article slugs with honest modification dates", () => {
  const entries = buildSitemapEntries(publicRoutes, baseUrl)

  for (const post of getBlogPostPaths()) {
    const tr = entries.find(entry => entry.url === new URL(post.tr, baseUrl).href)
    const en = entries.find(entry => entry.url === new URL(`/en${post.en}`, baseUrl).href)
    assert.equal(tr.lastModified, post.lastModified)
    assert.equal(en.lastModified, post.lastModified)
    assert.equal(tr.alternates.languages.en, en.url)
    assert.equal(en.alternates.languages.tr, tr.url)
  }
})

test("sitemap publishes the Istanbul service page and localized case studies", () => {
  const entries = buildSitemapEntries(publicRoutes, baseUrl)
  const local = entries.find(entry => entry.url === `${baseUrl}/istanbul-yazilim-sirketi`)
  assert.equal(local.alternates.languages.en, `${baseUrl}/en/istanbul-software-company`)
  assert.ok(entries.some(entry => entry.url === `${baseUrl}/projects/z-grup-insaat`))
  assert.ok(entries.some(entry => entry.url === `${baseUrl}/en/projects/z-group-construction`))
  assert.ok(entries.some(entry => entry.url === `${baseUrl}/projects/salihogullari-hafriyat`))
})

test("robots policy permits public crawling and prevents admin and API crawling", () => {
  assert.deepEqual(buildRobotsPolicy(baseUrl), {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin", "/en/admin"] },
    sitemap: "https://adakansoftware.com/sitemap.xml",
    host: "https://adakansoftware.com",
  })
})

test("llms index includes canonical public marketing pages and omits legal pages", () => {
  const output = buildLlmsText({ name: "Adakan Software", location: "Istanbul, Turkey", baseUrl, routes: publicRoutes, pageTitles: generatedRoutes, phone: "+90 539 941 65 21" })
  assert.ok(output.includes("[+905399416521](tel:+905399416521)"))
  assert.ok(output.includes("https://wa.me/905399416521"))

  assert.ok(output.includes("[Yazılım Geliştirme ve Web Tasarım Hizmetleri](https://adakansoftware.com/services)"))
  assert.ok(output.includes("[Web Sitesi ve Yazılım Satın Alma Rehberleri](https://adakansoftware.com/blog)"))
  assert.ok(output.includes("İnci Kuyumculuk jewellery website and catalogue"))
  assert.ok(output.includes("₺20.000’den (TRY)"))
  assert.ok(output.includes("From $389 (USD)"))
  assert.match(output, /ozel-yazilim-gelistirme-rehberi/)
  assert.doesNotMatch(output, /\/privacy\)/)
  assert.ok(output.includes("https://adakansoftware.com/en/projects/inci-jewellery"))
  assert.ok(output.includes("https://adakansoftware.com/en/van-software-company"))
})
