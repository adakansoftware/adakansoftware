import { HevrenixPage } from "@/components/hevrenix-page"
import { createRouteMetadata } from "@/lib/metadata"
import { getPrefixedLocaleStaticParams, getPrefixedRouteLocale } from "@/lib/route-locale"

export function generateStaticParams() {
  return getPrefixedLocaleStaticParams()
}

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  return createRouteMetadata("hevrenix", await getPrefixedRouteLocale(params), "/hevrenix")
}

export default async function Page({ params }: Props) {
  return <HevrenixPage locale={await getPrefixedRouteLocale(params)} />
}
