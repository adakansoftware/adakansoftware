import { notFound } from "next/navigation"

import { PageJsonLd } from "@/components/page-json-ld"
import { PricingSection } from "@/components/pricing-section"
import { isLocale } from "@/lib/i18n"
import { createRouteMetadata } from "@/lib/metadata"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  return createRouteMetadata("pricing", locale, "/pricing")
}

export default async function LocalizedPricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return <><PageJsonLd locale={locale} path="/pricing" /><PricingSection asPage locale={locale} /></>
}
