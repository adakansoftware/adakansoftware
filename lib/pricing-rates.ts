import type { Locale } from "./i18n"

export const pricingRates = {
  logo: [5000, 7500, 10000],
  web: [20000, 35000, 55000],
} as const

// ECB reference rates, 2026-12-23. Keep the same snapshot across pages and quotes.
const tryPerUsd = 54.9524 / 1.0678

export function startingPrice(amount: number, locale: Locale) {
  if (locale === "tr") return `₺${amount.toLocaleString("tr-TR")}’den`
  const dollars = Math.round(amount / tryPerUsd)
  return `From $${dollars.toLocaleString("en-US")}`
}
