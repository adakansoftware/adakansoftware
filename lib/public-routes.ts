import { pricingRates, startingPrice } from "./pricing-rates.ts"
import type { Locale } from "./i18n"
import type { RouteMetadataKey } from "./route-metadata-content"
import { getBlogPostPaths, type BlogPostKey } from "./blog-posts.ts"
import { getOptimizedProjectImage, getOptimizedLogoImage } from "./project-image-assets.ts"
import { selectHomepageProjects } from "./public-projects.ts"
import { getCaseStudy, getCaseStudyPaths, type CaseStudyKey } from "./case-studies.ts"

export type PublicRoute = {
  path: string
  metadataKey: RouteMetadataKey
  llms: boolean
  indexable?: boolean
  images?: readonly string[]
  localizedPaths?: Partial<Record<Locale, string>>
  lastModified: string
  blogPostKey?: BlogPostKey
}

const siteContentRevision = "2026-09-25"

const blogPublicRoutes = getBlogPostPaths().map((post) => ({
  path: post.tr,
  localizedPaths: { tr: post.tr, en: post.en },
  metadataKey: "blog" as const,
  llms: true,
  lastModified: post.lastModified,
  blogPostKey: post.key,
}))

const serviceImages = ["/editorial/project-web.webp", "/editorial/project-erp-lite.webp", "/editorial/project-application.webp", "/editorial/project-hotel.webp"]
const cover = (key: CaseStudyKey) => getOptimizedProjectImage(getCaseStudy(key, "tr").coverImage)
const tableFlowDashboard = "/demos/tableflow-pos-dashboard.png"
const tableFlowMobile = "/editorial/tableflow-mobile.png"

const caseStudyPublicRoutes = getCaseStudyPaths().map((study) => ({
  path: study.tr,
  localizedPaths: { tr: study.tr, en: study.en },
  metadataKey: "projects" as const,
  llms: true,
  lastModified: study.lastModified,
  images: [cover(study.key)],
}))

export const publicRoutes = [
  { path: "/", metadataKey: "home", llms: true, lastModified: "2026-11-28", images: [...serviceImages, tableFlowDashboard, tableFlowMobile] },
  { path: "/hevrenix", metadataKey: "hevrenix", llms: true, lastModified: "2027-01-02", images: ["/hevrenix.png"] },
  { path: "/about", metadataKey: "about", llms: true, lastModified: "2026-11-28", images: ["/editorial/project-erp-lite.webp", "/editorial/project-hotel.webp", tableFlowMobile] },
  { path: "/approach", metadataKey: "approach", llms: true, lastModified: "2026-11-28" },
  { path: "/blog", metadataKey: "blog", llms: true, lastModified: "2026-12-31" },
  ...blogPublicRoutes,
  { path: "/careers", metadataKey: "careers", llms: false, indexable: false, lastModified: siteContentRevision },
  { path: "/contact", metadataKey: "contact", llms: true, lastModified: "2026-11-28" },
  { path: "/demos", metadataKey: "demos", llms: true, lastModified: siteContentRevision, images: [tableFlowDashboard, cover("z-grup-insaat"), "/demos/adakan-dental-clinic.png", cover("salihogullari-hafriyat")] },
  { path: "/istanbul-yazilim-sirketi", localizedPaths: { tr: "/istanbul-yazilim-sirketi", en: "/istanbul-software-company" }, metadataKey: "istanbulSoftwareCompany", llms: true, lastModified: "2027-01-01" },
  { path: "/van-yazilim-firmasi", localizedPaths: { tr: "/van-yazilim-firmasi", en: "/van-software-company" }, metadataKey: "vanSoftwareCompany", llms: true, lastModified: "2027-01-01" },
  { path: "/logo", metadataKey: "logo", llms: true, lastModified: "2026-12-18" },
  { path: "/privacy", metadataKey: "privacy", llms: false, lastModified: "2026-09-30" },
  { path: "/pricing", metadataKey: "pricing", llms: true, lastModified: "2026-11-28" },
  ...([{ id: "logo", metadataKey: "pricingLogo" }, { id: "web", metadataKey: "pricingWeb" }, { id: "yazilim", metadataKey: "pricingSoftware" }] as const).map(category => ({ path: `/pricing/${category.id}`, metadataKey: category.metadataKey, llms: true, lastModified: "2026-11-28" })),
  { path: "/projects", metadataKey: "projects", llms: true, lastModified: "2026-12-18" },
  ...caseStudyPublicRoutes,
  { path: "/services", metadataKey: "services", llms: true, lastModified: "2026-11-27", images: serviceImages },
  { path: "/services/software-development", metadataKey: "services", llms: true, lastModified: "2026-12-30" },
  { path: "/services/web-development", metadataKey: "services", llms: true, lastModified: "2026-12-31" },
  { path: "/services/nextjs-development", metadataKey: "services", llms: true, lastModified: "2026-12-30" },
  { path: "/services/web-application-development", metadataKey: "services", llms: true, lastModified: "2026-12-30" },
  { path: "/services/business-automation", metadataKey: "services", llms: true, lastModified: "2026-12-30" },
  { path: "/services/ui-ux-design", metadataKey: "services", llms: true, lastModified: "2026-12-30" },
  { path: "/terms", metadataKey: "terms", llms: false, lastModified: siteContentRevision },
  { path: "/testimonials", metadataKey: "testimonials", llms: false, indexable: false, lastModified: siteContentRevision },
] as const satisfies readonly PublicRoute[]

export function getLocalizedPublicPath(route: PublicRoute, locale: Locale): string {
  const localizedPath = route.localizedPaths?.[locale] ?? route.path
  return locale === "tr" ? localizedPath : localizedPath === "/" ? "/en" : `/en${localizedPath}`
}

export function getPublicUrl(route: PublicRoute, locale: Locale, baseUrl: string): string {
  const url = new URL(getLocalizedPublicPath(route, locale), baseUrl).toString()
  return getLocalizedPublicPath(route, locale) === "/" ? url.replace(/\/$/, "") : url
}

export function getPublicRouteByPath(path: string): PublicRoute | undefined {
  return publicRoutes.find((route) => route.path === path)
}

type Portfolio = {
  projects: readonly { title: string; coverImage?: string }[]
  logos: readonly { logoImage?: string }[]
}

function portfolioImages(path: string, data?: Portfolio) {
  if (!data || !["/", "/projects", "/logo"].includes(path)) return []
  const projects = path === "/" ? selectHomepageProjects(data.projects) : data.projects
  const covers = path === "/logo" ? [] : projects.flatMap(p => p.coverImage ? [getOptimizedProjectImage(p.coverImage)] : [])
  const logos = path === "/" ? [] : data.logos.flatMap(l => l.logoImage ? [getOptimizedLogoImage(l.logoImage)] : [])
  return [...covers, ...logos]
}

export function buildSitemapEntries(routes: readonly PublicRoute[], baseUrl: string, portfolio?: Record<Locale, Portfolio>) {
  return routes.filter((route) => route.indexable !== false).flatMap((route) => {
    const alternates = {
      languages: {
        tr: getPublicUrl(route, "tr", baseUrl),
        en: getPublicUrl(route, "en", baseUrl),
        "x-default": getPublicUrl(route, "tr", baseUrl),
      },
    }

    return (["tr", "en"] as const).map(locale => {
      const sources = [...(route.images ?? []), ...portfolioImages(route.path, portfolio?.[locale])]
      const images = [...new Set(sources.map(src => new URL(src, baseUrl).href))].slice(0, 1000)
      return { url: getPublicUrl(route, locale, baseUrl), alternates,
        ...(images.length ? { images } : {}), lastModified: route.lastModified }
    })
  })
}

export function buildRobotsPolicy(baseUrl: string) {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin", "/en/admin"] },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  }
}

export function buildLlmsText({
  name,
  location,
  baseUrl,
  routes,
  phone,
  pageTitles,
}: {
  name: string
  location: string
  baseUrl: string
  routes: readonly PublicRoute[]
  phone: string
  pageTitles: readonly { tr: string; titles: { tr: string; en: string } }[]
}) {
  const digits = phone.replace(/\D/g, "")
  const contact = digits
    ? `## İletişim / Contact\n\nTelefon / Phone: [+${digits}](tel:+${digits}) · [WhatsApp](https://wa.me/${digits})\n\n[İletişim](${baseUrl}/contact) · [Contact](${baseUrl}/en/contact)\n\n`
    : ""
  const links = routes
    .filter((route) => route.llms && route.indexable !== false)
    .map((route) => {
      const titles = pageTitles.find(entry => entry.tr === route.path)?.titles
      const label = titles?.tr ?? name
      const en = titles?.en ?? name
      return `- [${label}](${getPublicUrl(route, "tr", baseUrl)}) · [${en} (EN)](${getPublicUrl(route, "en", baseUrl)})`
    })
    .join("\n")

  const prices = (["logo", "web"] as const).map(category => {
    const amount = pricingRates[category][0]
    const label = category === "logo" ? "Logo tasarımı / Logo design" : "Web sitesi / Website"
    return label + " — " + startingPrice(amount, "tr") + " (TRY) · " + startingPrice(amount, "en") + " (USD)"
  }).join("\n\n")
  return `# ${name}\n\n> ${location}. Web design, custom software, workflow automation, UI/UX and logo design.\n\nAdakan Software İstanbul merkezlidir. Van’daki işletmelere uzaktan hizmet verir. İnci Kuyumculuk için Van’da ürün kataloğu, Salihoğulları Hafriyat için Adana’da hizmet ve filo sayfaları geliştirdi.\n\n${contact}## Başlangıç fiyatları / Starting prices\n\n${prices}\n\nÖzel yazılım için kapsam belirlenerek teklif verilir. / Custom software is quoted by scope.\n\n## Canonical public pages\n\nTurkish pages are paired with their English versions. Pricing is in TRY for Turkish pages and USD for English pages.\n\n${links}\n`
}
