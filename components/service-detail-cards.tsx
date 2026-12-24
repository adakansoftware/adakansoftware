import Image from "next/image"
import { withLocale, type Locale } from "@/lib/i18n"
import { LogoConstruction } from "@/components/editorial/diagrams"
import { ArrowLink } from "@/components/editorial/links"

type ServiceDetail = { id: string; title: string; outcome: string; items: string[] }

const previews: Record<string, [string, string]> = {
  "web-design": ["web", "/services/web-development"],
  "brand-identity": ["logo", "/logo"],
  "ui-ux": ["hotel", "/services/ui-ux-design"],
  "software-development": ["erp-lite", "/services/software-development"],
  frontend: ["application", "/services/web-application-development"],
}

export function ServiceDetailCards({ details, locale }: { details: ServiceDetail[]; locale: Locale }) {
  return details.map(({ id, title, outcome, items }) => {
    const [image, href] = previews[id] ?? ["web", "/contact"]
    return (
      <article key={id} id={id} className="grid scroll-mt-20 items-center gap-8 border-t border-line py-12 lg:grid-cols-2 lg:gap-20 lg:py-20">
        <div>
          <h2 className="type-title">{title}</h2>
          <p className="type-body mt-4 mb-6 text-muted-foreground">{outcome}</p>
          <ul className="mb-6">
            {items.map(item => <li key={item} className="border-t border-line py-3 text-sm">{item}</li>)}
          </ul>
          <ArrowLink href={withLocale(href, locale)}>{locale === "tr" ? "Hizmeti incele" : "Explore service"}</ArrowLink>
        </div>
        <div className="relative grid aspect-[16/10] place-items-center overflow-hidden rounded-md bg-surface">
          {image === "logo" ? <LogoConstruction tr={locale === "tr"} /> :
            <Image fill src={`/editorial/project-${image}.webp`} alt="" sizes="(min-width: 1024px) 45vw, 94vw" className="object-contain" />}
        </div>
      </article>
    )
  })
}
