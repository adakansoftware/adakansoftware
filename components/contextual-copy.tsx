import { getBlogPostPaths } from "@/lib/blog-posts"
import { getCaseStudyPaths } from "@/lib/case-studies"
import { withLocale, type Locale } from "@/lib/i18n"
import type { ServicePageSlug } from "@/lib/service-pages"

const destinations = [...getBlogPostPaths(), ...getCaseStudyPaths(), {
  key: "web-pricing" as const,
  tr: "/pricing/web",
  en: "/pricing/web",
}, {
  key: "logo-pricing" as const,
  tr: "/pricing/logo",
  en: "/pricing/logo",
}, {
  key: "software-pricing" as const,
  tr: "/pricing/yazilim",
  en: "/pricing/yazilim",
}, {
  key: "pricing" as const,
  tr: "/pricing",
  en: "/pricing",
}, {
  key: "approach" as const,
  tr: "/approach",
  en: "/approach",
}, {
  key: "van" as const,
  tr: "/van-yazilim-firmasi",
  en: "/van-software-company",
}, {
  key: "istanbul" as const,
  tr: "/istanbul-yazilim-sirketi",
  en: "/istanbul-software-company",
}]
const cityLabels = {
  van: { tr: "Van yazılım hizmetleri", en: "Software services in Van" },
  istanbul: { tr: "İstanbul web yazılım hizmetleri", en: "Web development in Istanbul" },
}
type Destination = (typeof destinations)[number]["key"] | "demos"
type Reference = [tr: string, en: string, target: Destination]

const references: Partial<Record<Destination | ServicePageSlug | "software", Reference[]>> = {
  "dental-guide": [
    ["diş kliniği demosunu", "dental clinic demo", "demos"],
    ["web sitesi paketlerini", "website packages", "web-pricing"],
  ],
  "erp-guide": [["Yazılım fiyatlarını", "software pricing", "software-pricing"]],
  "crm-guide": [
    ["İstanbul’da teklif takibi", "quote tracking in Istanbul", "istanbul"],
    ["yazılım fiyatlarını", "software pricing", "software-pricing"],
  ],
  "software-development": [["Çalışma yöntemimiz", "Our delivery process", "approach"]],
  "web-application-development": [["Çalışma yöntemimiz", "Our delivery process", "approach"]],
  "search-visibility-guide": [
    ["İnci Kuyumculuk", "İnci Kuyumculuk", "inci-kuyumculuk"],
    ["Salihoğulları Hafriyat", "Salihoğulları Hafriyat", "salihogullari-hafriyat"],
  ],
  "web-development": [
    ["SEO ve GEO", "SEO and GEO", "search-visibility-guide"],
    ["İnci Kuyumculuk", "İnci Kuyumculuk", "inci-kuyumculuk"],
    ["Salihoğulları Hafriyat", "Salihoğulları Hafriyat", "salihogullari-hafriyat"],
  ],
  "business-automation": [["özel yazılım", "custom software", "custom-software-guide"]],
  "business-automation-guide": [
    ["yazılım fiyatlarını", "software pricing", "software-pricing"],
    ["diş kliniği demosunda", "dental clinic demo", "demos"],
  ],
  "custom-software-guide": [
    ["İstanbul’da teklif takibi", "quote tracking in Istanbul", "istanbul"],
    ["paket fiyatlarını", "package prices", "pricing"],
  ],
  "corporate-website-cost": [
    ["web sitesi paketlerini", "website packages", "web-pricing"],
    ["İnci Kuyumculuk", "İnci Kuyumculuk", "inci-kuyumculuk"],
  ],
  "logo-design-guide": [["logo paketleri sayfasında", "logo pricing page", "logo-pricing"]],
  "ui-ux-design": [["İnci Kuyumculuk", "İnci Kuyumculuk", "inci-kuyumculuk"]],
  van: [
    ["İnci Kuyumculuk", "İnci Kuyumculuk", "inci-kuyumculuk"],
    ["Salihoğulları Hafriyat", "Salihoğulları Hafriyat", "salihogullari-hafriyat"],
  ],
  istanbul: [
    ["Web sitesi paketleri", "Website packages", "web-pricing"],
    ["Z Grup İnşaat", "Z Grup İnşaat", "z-grup-insaat"],
    ["Salihoğulları Hafriyat", "Salihoğulları Hafriyat", "salihogullari-hafriyat"],
  ],
  "inci-kuyumculuk": [["Van’daki", "in Van", "van"], ["ürün referansını", "reference of a piece", "jewelry-guide"]],
  "salihogullari-hafriyat": [
    ["Hafriyat ve iş makinesi hizmetlerinde", "Excavation and machinery", "excavation-guide"],
    ["hızlı teklif akışı", "direct quote journey", "van"],
    ["kurumsal web deneyimi", "corporate web experience", "istanbul"],
  ],
  "z-grup-insaat": [["nasıl teklif alacağını", "how to request a quote", "excavation-guide"]],
  software: [["TableFlow", "TableFlow", "restaurant-guide"]],
  "jewelry-guide": [["Van’daki", "in Van", "van"], ["İnci Kuyumculuk", "İnci Kuyumculuk", "inci-kuyumculuk"]],
  "excavation-guide": [
    ["Z Grup İnşaat", "Z Grup İnşaat", "z-grup-insaat"],
    ["Salihoğulları Hafriyat", "Salihoğulları Hafriyat", "salihogullari-hafriyat"],
  ],
  "restaurant-guide": [["TableFlow", "TableFlow", "demos"]],
}

export function ContextualCopy({ source, locale, text }: {
  source: keyof typeof references
  locale: Locale
  text: string
}) {
  const parts = []
  let cursor = 0
  // The same phrases can appear in a different order in translation.
  const matches = (references[source] ?? []).map(([tr, en, target]) => {
    const phrase = locale === "tr" ? tr : en
    return { phrase, target, index: text.indexOf(phrase) }
  }).sort((a, b) => a.index - b.index)
  for (const { phrase, target, index } of matches) {
    if (index < cursor) continue
    const path = target === "demos" ? "/demos" : destinations.find(route => route.key === target)?.[locale]
    if (!path) continue
    const city = target === "van" || target === "istanbul" ? cityLabels[target][locale] : undefined
    parts.push(text.slice(cursor, index),
      <a key={target} href={withLocale(path, locale)} title={city} aria-label={city && `${phrase} — ${city}`}>{phrase}</a>)
    cursor = index + phrase.length
  }
  return <>{parts}{text.slice(cursor)}</>
}
