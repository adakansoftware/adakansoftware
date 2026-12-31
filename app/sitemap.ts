import type { MetadataRoute } from "next"

import { buildSitemapEntries, publicRoutes } from "@/lib/public-routes"
import { siteConfig } from "@/lib/site-config"
import { getManagedLogoWorks, getManagedProjects } from "@/lib/content"
import type { Locale } from "@/lib/i18n"

async function portfolio(locale: Locale) {
  const [projects, logos] = await Promise.all([getManagedProjects(locale), getManagedLogoWorks(locale)])
  return { projects, logos }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [tr, en] = await Promise.all([portfolio("tr"), portfolio("en")])
  const date = process.env.PORTFOLIO_PUBLISHED_DATE
  const routes = publicRoutes.map(route => route.path === "/projects" && date && date > route.lastModified
    ? { ...route, lastModified: date } : route)
  // Next's XML writer interpolates image locations verbatim, including CDN queries.
  return buildSitemapEntries(routes, siteConfig.url, { tr, en }).map(entry => ({
    ...entry, images: entry.images?.map(url => url.replaceAll("&", "&amp;")),
  }))
}
export const dynamic = "force-static"
