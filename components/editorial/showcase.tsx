import { withLocale, type Locale } from '@/lib/i18n'
import { ArrowLink } from '@/components/editorial/links'
import Image from 'next/image'
import { Reveal } from '@/components/editorial/reveal'

export function Showcase({ locale = 'tr' }: { locale?: Locale }) {
  const tr = locale === 'tr'
  return (
    <section aria-label={tr ? "Yazılım sunumu" : "Software showcase"} className="stage grain overflow-hidden">
      <div className="shell py-16 md:py-20 lg:py-24">
        <Reveal variant="fade" className="relative mx-auto max-w-[1120px]">
          <div className="relative pb-[4%]">
            <Image
              src="/demos/tableflow-pos-dashboard.png"
              alt={tr ? "TableFlow masa durumu, siparişler ve satış raporları" : "TableFlow tables, orders and sales reports"}
              width={1440}
              height={1190}
              sizes="(min-width: 1200px) 986px, 86vw"
              className="h-auto w-[88%] rounded-lg ring-4 ring-white/15 shadow-2xl"
            />
            <Image
              src="/editorial/tableflow-mobile.png"
              alt={tr ? "TableFlow mobil görünümü" : "TableFlow mobile dashboard"}
              width={390}
              height={844}
              sizes="(min-width: 1200px) 235px, 21vw"
              className="absolute bottom-0 right-0 h-auto w-[21%] rounded-[2vw] border-[3px] border-zinc-800 shadow-2xl sm:border-[6px]"
            />
          </div>
        </Reveal>

        <Reveal className="mt-6 flex flex-col gap-5 md:mt-8 md:flex-row md:items-end md:justify-between md:gap-10">
          <p className="type-lede max-w-[34rem] text-stage-muted">
            {tr ? "TableFlow ile masaları, siparişleri ve günlük satışları tek ekrandan takip edin." : "Track tables, orders and daily sales in one place with TableFlow."}
          </p>
          <ArrowLink href={withLocale('/demos', locale)} className="text-stage-ink">
            {tr ? "Demoları incele" : "Browse demos"}
          </ArrowLink>
        </Reveal>
      </div>
    </section>
  )
}
