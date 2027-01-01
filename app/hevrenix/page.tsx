import { HevrenixPage } from "@/components/hevrenix-page"
import { createRouteMetadata } from "@/lib/metadata"

export const metadata = createRouteMetadata("hevrenix", "tr", "/hevrenix")

export default function Page() {
  return <HevrenixPage locale="tr" />
}
