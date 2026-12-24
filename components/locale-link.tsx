"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { type Locale, stripLocalePrefix } from "@/lib/i18n"
import { getLocalizedRouteAlternate } from "@/lib/localized-route-map"
import { withQuotePackage } from "@/lib/quote-options"

type Props = { pathname: string; locale: Locale; onClick: () => void }

function LanguageAnchor({ href, locale, onClick }: { href: string; locale: Locale; onClick: () => void }) {
  return <a className="studio-language" href={href} lang={locale === "tr" ? "en" : "tr"} onClick={onClick} aria-label={locale === "tr" ? "Switch to English" : "Türkçeye geç"}>{locale === "tr" ? "EN" : "TR"}</a>
}

function PackageLanguageAnchor({ href, locale, onClick }: { href: string; locale: Locale; onClick: () => void }) {
  const params = useSearchParams()
  return <LanguageAnchor href={withQuotePackage(href, params.get("package"))} locale={locale} onClick={onClick} />
}

export function LocaleLink({ pathname, locale, onClick }: Props) {
  const href = getLocalizedRouteAlternate(pathname, locale === "tr" ? "en" : "tr")
  const fallback = <LanguageAnchor href={href} locale={locale} onClick={onClick} />
  return stripLocalePrefix(pathname) === "/contact"
    ? <Suspense fallback={fallback}><PackageLanguageAnchor href={href} locale={locale} onClick={onClick} /></Suspense>
    : fallback
}
