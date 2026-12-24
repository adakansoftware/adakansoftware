import Link from "next/link"
import { withLocale, type Locale } from "@/lib/i18n"
import { logoServiceContent } from "@/lib/logo-service-content"
import { logoDesignGuide } from "@/lib/logo-design-guide"
import { pricing } from "@/components/pricing-section"

export function LogoServiceDetails({ locale }: { locale: Locale }) {
  const copy = logoServiceContent[locale]
  const packages = pricing[locale].groups.find(group => group.id === "logo")!.items

  return <div className="section-shell space-y-16 py-12 md:py-16">
    <section className="max-w-3xl">
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{copy.title}</h2>
      <p className="mt-5 leading-8 text-muted-foreground">{copy.description}</p>
    </section>
    <section>
      <h2 className="text-2xl font-bold md:text-3xl">{copy.processTitle}</h2>
      <ol className="mt-7 grid gap-6 md:grid-cols-2">
        {copy.steps.map(step => <li key={step.title} className="rounded-2xl border border-border/50 p-6"><h3 className="text-lg font-semibold">{step.title}</h3><p className="mt-3 leading-7 text-muted-foreground">{step.description}</p></li>)}
      </ol>
    </section>
    <section>
      <h2 className="text-2xl font-bold md:text-3xl">{copy.pricingTitle}</h2>
      <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">{copy.pricingDescription}</p>
      <div className="mt-7 grid gap-4 lg:grid-cols-3">
        {packages.map(item => (
          <section key={item.name} className="rounded-2xl border border-border/50 p-6">
            <h3 className="text-lg font-semibold">{item.name}</h3>
            <p className="mt-3 text-2xl font-semibold">{item.price}</p>
            <p className="mt-1 text-sm text-muted-foreground">{item.priceNote}</p>
            <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-6 text-muted-foreground">
              {item.features.map(feature => <li key={feature}>{feature}</li>)}
            </ul>
          </section>
        ))}
      </div>
      <Link className="studio-link mt-6" href={withLocale("/pricing/logo", locale)}>{copy.pricingLink}</Link>
    </section>
    <section className="max-w-4xl">
      <h2 className="text-2xl font-bold md:text-3xl">{copy.faqTitle}</h2>
      <div className="mt-7 divide-y divide-border/50 border-y border-border/50">
        {copy.faqs.map(faq => <details key={faq.question} className="py-5"><summary className="cursor-pointer font-semibold">{faq.question}</summary><p className="mt-4 leading-7 text-muted-foreground">{faq.answer}</p></details>)}
      </div>
    </section>
    <section className="max-w-3xl rounded-2xl border border-border/50 p-6 sm:p-8">
      <h2 className="text-2xl font-bold">{copy.guideTitle}</h2>
      <p className="mt-4 leading-7 text-muted-foreground">{copy.guideDescription}</p>
      <Link className="studio-link mt-5" href={withLocale(`/blog/${logoDesignGuide[locale].slug}`, locale)}>{copy.guideLink}</Link>
    </section>
  </div>
}
