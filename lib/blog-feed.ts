import { getBlogPosts } from "./blog-posts"
import { withLocale, type Locale } from "./i18n"
import { siteConfig } from "./site-config"

function escapeXml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;")
}

export function blogFeedPath(locale: Locale) {
  return locale === "tr" ? "/feed.xml" : "/feed-en.xml"
}

export function blogFeed(locale: Locale) {
  const posts = getBlogPosts(locale).sort((a, b) => b.modifiedAt.localeCompare(a.modifiedAt))
  const absolute = (path: string) => escapeXml(new URL(path, siteConfig.url).href)
  const blog = absolute(withLocale("/blog", locale))
  const date = (value: string) => new Date(value).toISOString()
  const entries = posts.map(post => {
    const url = absolute(withLocale(`/blog/${post.slug}`, locale))
    return `<entry>
      <id>${url}</id><link href="${url}"/>
      <title>${escapeXml(post.title)}</title>
      <published>${date(post.publishedAt)}</published>
      <updated>${date(post.modifiedAt)}</updated>
      <summary>${escapeXml(post.excerpt)}</summary>
    </entry>`
  })
  return new Response(`<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${locale}">
  <id>${blog}</id>
  <title>${escapeXml(siteConfig.name)} — ${locale === "tr" ? "Rehberler" : "Guides"}</title>
  <author><name>${escapeXml(siteConfig.name)}</name></author>
  <link href="${blog}"/>
  <link rel="self" href="${absolute(blogFeedPath(locale))}"/>
  <updated>${date(posts[0].modifiedAt)}</updated>
  ${entries.join("\n")}
</feed>`, { headers: { "Content-Type": "application/atom+xml; charset=utf-8" } })
}
