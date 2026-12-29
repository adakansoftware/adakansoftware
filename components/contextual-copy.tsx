import { getBlogPostPaths } from "@/lib/blog-posts"
import { getCaseStudyPaths } from "@/lib/case-studies"
import { withLocale, type Locale } from "@/lib/i18n"

const destinations = [...getBlogPostPaths(), ...getCaseStudyPaths()]
type Destination = (typeof destinations)[number]["key"] | "demos"
type Reference = [tr: string, en: string, target: Destination]

const references: Partial<Record<Destination | "software", Reference[]>> = {
  "inci-kuyumculuk": [["ürün referansını", "reference of a piece", "jewelry-guide"]],
  "salihogullari-hafriyat": [["Hafriyat ve iş makinesi hizmetlerinde", "Excavation and machinery", "excavation-guide"]],
  "z-grup-insaat": [["nasıl teklif alacağını", "how to request a quote", "excavation-guide"]],
  software: [["TableFlow", "TableFlow", "restaurant-guide"]],
  "jewelry-guide": [["İnci Kuyumculuk", "İnci Kuyumculuk", "inci-kuyumculuk"]],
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
  for (const [tr, en, target] of references[source] ?? []) {
    const phrase = locale === "tr" ? tr : en
    const index = text.indexOf(phrase, cursor)
    if (index < 0) continue
    const path = target === "demos" ? "/demos" : destinations.find(route => route.key === target)?.[locale]
    if (!path) continue
    parts.push(text.slice(cursor, index), <a key={target} href={withLocale(path, locale)}>{phrase}</a>)
    cursor = index + phrase.length
  }
  return <>{parts}{text.slice(cursor)}</>
}
