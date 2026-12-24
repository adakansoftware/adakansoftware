import { withLocale, type Locale } from '@/lib/i18n'
import { Sculpture } from '@/components/brand/sculpture'
import { ArrowLink, ButtonLink } from '@/components/editorial/links'
import { Reveal } from '@/components/editorial/reveal'

export function Hero({ locale = 'tr' }: { locale?: Locale }) {
  const tr = locale === 'tr'
  return (
    <section aria-labelledby="hero-baslik" className="relative overflow-hidden">
      <div className="shell">
        <div className="grid items-center gap-y-10 pb-14 pt-10 sm:pt-12 lg:min-h-[620px] lg:grid-cols-12 lg:gap-x-4 lg:pb-16 lg:pt-4">
          <div className="relative z-10 lg:col-span-7">
            <Reveal as="h1" id="hero-baslik" className="type-hero text-balance text-foreground">
              {tr ? 'Web tasarımı' : 'Web design'}
              <br className="hidden sm:block" /> {tr ? 've özel yazılım.' : 'and custom software.'}
            </Reveal>
            <Reveal as="p" delay={90} className="type-lede mt-6 max-w-[30rem] text-muted-foreground sm:mt-8">
              {tr ? "Web sitenizde müşterileriniz kolayca teklif istesin. Ekibiniz de siparişten tahsilata kadar her adımı tek ekrandan izlesin." : "Make it easy for customers to request a quote on your website and for your team to track every order through to payment."}
            </Reveal>
            <Reveal delay={180} className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-2 sm:mt-11">
              <ButtonLink href={withLocale("/contact", locale)}>{tr ? "Teklif isteyin" : "Request a quote"}</ButtonLink>
              <ArrowLink href={withLocale("/projects", locale)} className="text-[16px]">
                {tr ? "İşlerimizi inceleyin" : "Explore our work"}
              </ArrowLink>
            </Reveal>
          </div>

          <Reveal
            variant="fade"
            delay={140}
            className="relative lg:col-span-5 lg:-mr-10 xl:-mr-14"
          >
            <div className="stage grain plate-fade relative mx-auto aspect-square w-full max-w-[340px] overflow-hidden rounded-md sm:max-w-[440px] lg:mx-0 lg:max-w-none">
              <Sculpture />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
