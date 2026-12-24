import { PageJsonLd } from "@/components/page-json-ld"
import { PricingSection } from "@/components/pricing-section"
import { createRouteMetadata } from "@/lib/metadata"

export const metadata = createRouteMetadata("pricing", "tr", "/pricing")

export default function PricingPage() {
  return <><PageJsonLd locale="tr" path="/pricing" /><PricingSection asPage locale="tr" /></>
}
