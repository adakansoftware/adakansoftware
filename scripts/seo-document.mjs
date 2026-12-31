/* global URL, Headers */
import assert from 'node:assert/strict'

const decode = value => value.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'")
function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(match => [match[1].toLowerCase(), decode(match[2] ?? match[3])]))
}
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map(match => attributes(match[0]))
const sameUrl = (a, b) => new URL(a).href === new URL(b).href

export function readSitemapEntries(xml) {
  return [...xml.matchAll(/<url>\s*([\s\S]*?)<\/url>/g)].map(([, body]) => {
    const url = decode(body.match(/<loc>([^<]+)<\/loc>/)?.[1] ?? '')
    assert.ok(url, 'Sitemap entry needs a URL')
    const alternates = Object.fromEntries(tags(body, 'xhtml:link').filter(tag => tag.rel === 'alternate').map(tag => [tag.hreflang, tag.href]))
    const images = [...body.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map(match => decode(match[1]))
    return { url, alternates, images }
  })
}

export function verifySeoDocument(html, { url, alternates, images = [] }, headers = new Headers()) {
  const fail = message => `${url}: ${message}`
  assert.doesNotMatch(headers.get('x-robots-tag') ?? '', /\b(noindex|none)\b/i, fail('X-Robots-Tag blocks indexing'))
  const clean = html.replace(/<!--[\s\S]*?-->/g, '')
  const markup = clean.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
  const head = markup.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? ''
  const links = tags(head, 'link')
  if (images.length) {
    const sources = new Set(tags(markup, 'img').filter(tag => tag.src).map(tag => new URL(tag.src, url).href))
    assert.equal(new Set(images).size, images.length, fail('Duplicate sitemap image'))
    for (const image of images) {
      const asset = new URL(image)
      assert.ok(!asset.username && !asset.password && (asset.origin === new URL(url).origin || asset.protocol === 'https:'), fail('Invalid image URL'))
      assert.ok(sources.has(image), fail('Image missing from page: ' + image))
    }
  }
  const canonicals = links.filter(tag => tag.rel === 'canonical')
  assert.equal(canonicals.length, 1, fail('Expected one canonical'))
  assert.ok(sameUrl(canonicals[0].href, url), fail('Wrong canonical'))
  const metadata = tags(head, 'meta')
  for (const meta of metadata.filter(tag => /^(robots|googlebot)$/i.test(tag.name ?? ''))) {
    assert.doesNotMatch(meta.content ?? '', /\b(noindex|none)\b/i, fail('Meta robots blocks indexing'))
  }
  assert.ok(head.match(/<title\b[^>]*>\s*[^<\s][\s\S]*?<\/title>/i), fail('Missing title'))
  assert.ok(metadata.some(tag => tag.name === 'description' && tag.content?.trim()), fail('Missing description'))
  assert.equal((markup.match(/<h1\b/gi) ?? []).length, 1, fail('Expected one H1'))
  const locale = new URL(url).pathname.match(/^\/en(?:\/|$)/) ? 'en' : 'tr'
  assert.equal(tags(markup, 'html')[0]?.lang, locale, fail('Wrong document language'))
  for (const language of ['tr', 'en', 'x-default']) {
    assert.ok(alternates[language], fail(`Missing sitemap alternate ${language}`))
    const matches = links.filter(tag => tag.rel === 'alternate' && tag.hreflang === language)
    assert.equal(matches.length, 1, fail(`Expected one ${language} alternate`))
    assert.ok(sameUrl(matches[0].href, alternates[language]), fail(`Wrong ${language} alternate`))
  }
  const schemas = [...clean.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].flatMap(([, attrs, content]) => {
    if (attributes(attrs).type !== 'application/ld+json') return []
    const parsed = JSON.parse(content)
    return Array.isArray(parsed) ? parsed : parsed['@graph'] ?? [parsed]
  })
  assert.ok(schemas.some(schema => schema['@type'] === 'WebPage' && schema.url && sameUrl(schema.url, url)), fail('Missing matching WebPage schema'))
}
