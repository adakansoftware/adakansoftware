import type { Locale } from "./i18n"
import { pricingRates, startingPrice } from "./pricing-rates.ts"

const categories = { tr: ["Logo", "Web sitesi", "Yazılım"], en: ["Logo", "Website", "Software"] }
const names = { tr: [["Temel", "Standart", "Premium"], ["Başlangıç", "Profesyonel", "Premium"], ["CRM", "ERP Lite — ön görüşme", "TableFlow — pilot"]], en: [["Basic", "Standard", "Premium"], ["Starter", "Professional", "Premium"], ["CRM", "ERP Lite — discovery", "TableFlow — pilot"]] }
const keys = ["logo", "web", "yazilim"] as const

export function getQuoteOptions(locale: Locale) {
  return keys.flatMap((category, group) => names[locale][group].map((name, index) => ({
    id: `${category}-${index}`,
    label: `${categories[locale][group]} · ${name}`,
    price: category === "yazilim" ? (locale === "tr" ? "Kapsama göre teklif" : "Quoted by scope") : startingPrice(pricingRates[category][index], locale),
  })))
}

export function getQuoteOption(id: string | null, locale: Locale) {
  return getQuoteOptions(locale).find(option => option.id === id)
}

export function buildQuotedProject(project: string, id: string, locale: Locale) {
  const option = getQuoteOption(id, locale)
  return option ? `${option.label} (${option.price})\n\n${project}` : project
}

export function quoteHref(category: string, index: number) {
  const id = `${category}-${index}`
  return getQuoteOption(id, "tr") ? `/contact?package=${id}` : "/contact"
}

export function withQuotePackage(path: string, id: string | null) {
  const url = new URL(path, "https://adakansoftware.com")
  if (getQuoteOption(id, "tr")) url.searchParams.set("package", id!)
  else url.searchParams.delete("package")
  return `${url.pathname}${url.search}${url.hash}`
}
