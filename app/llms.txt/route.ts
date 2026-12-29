import { generatedRoutes } from "@/lib/generated-route-data"
import { buildLlmsText, publicRoutes } from "@/lib/public-routes"
import { siteConfig } from "@/lib/site-config"
import { whatsAppPhoneNumber } from "@/lib/contact-links"

export function GET() {
  const body = buildLlmsText({
    name: siteConfig.name,
    location: siteConfig.location.en,
    baseUrl: siteConfig.url,
    routes: publicRoutes,
    pageTitles: generatedRoutes,
    phone: whatsAppPhoneNumber,
  })

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" } })
}
export const dynamic = "force-static"
