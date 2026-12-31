import { PhoneLink } from "@/components/phone-link"
import { withLocale, type Locale } from '@/lib/i18n'
import { ArrowLink } from '@/components/editorial/links'
import { Reveal } from '@/components/editorial/reveal'
import { siteConfig as site } from '@/lib/site-config'

export function CTASection({ locale = 'tr', linkIstanbul = true }: { locale?: Locale; linkIstanbul?: boolean }) {
  const tr = locale === 'tr'
  const location = tr ? "İstanbul, Türkiye" : "Istanbul, Türkiye"
  return (
    <section aria-labelledby="davet-baslik" className="on-paper">
      <div className="shell py-24 md:py-32 lg:py-40">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <Reveal className="lg:col-span-8">
            <h2 id="davet-baslik" className="type-display text-balance">
              {tr ? "Neyi kolaylaştıralım?" : "What could work better?"}
            </h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:pb-1">
            <p className="max-w-[21rem] text-[16px] leading-relaxed text-muted-foreground">
              {tr ? "Müşterileriniz nerede zorlanıyor? Ekibiniz en çok hangi işe zaman harcıyor? Bir örnek paylaşın, ilk adımı birlikte belirleyelim." : "Where do customers get stuck? What takes up too much of your team’s time? Share one example and we’ll work out where to start."}
            </p>
            <ArrowLink
              href={withLocale("/contact", locale)}
              className="mt-5 text-[clamp(1.125rem,1.5vw,1.375rem)]"
              arrowClassName="size-5"
            >
              {tr ? "Projenizi anlatın" : "Tell us about your project"}
            </ArrowLink>
          </Reveal>
        </div>

        <Reveal
          delay={160}
          className="mt-14 flex flex-col gap-5 border-t border-line pt-7 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between md:mt-20"
        >
          <a
            href={`mailto:${site.email}`}
            className="inline-flex min-h-11 items-center text-[clamp(1.05rem,1.3vw,1.25rem)] font-medium tracking-[-0.02em] transition-colors duration-200 hover:text-accent"
          >
            {site.email}
          </a>
          <PhoneLink locale={locale} />
          <p className="text-[14px] text-muted-foreground">
            {linkIstanbul ? <a href={tr ? "/istanbul-yazilim-sirketi" : "/en/istanbul-software-company"}>{location}</a> : location}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
