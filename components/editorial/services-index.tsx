'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'
import { LogoConstruction, WorkflowDiagram } from '@/components/editorial/diagrams'
import { ArrowLink } from '@/components/editorial/links'
import { Reveal } from '@/components/editorial/reveal'
import { withLocale, type Locale } from '@/lib/i18n'
import { cn } from '@/lib/utils'

function offerings(locale: Locale) {
  const tr = locale === 'tr'
  return [
    ['logo', 'logo-diagram', 'Logo tasarımı', 'Logo design', "Profil fotoğrafından mağaza tabelasına kadar her boyutta kolayca tanınan logolar tasarlıyoruz.", "A logo customers can recognise on a small profile photo or a storefront sign."],
    ['web-development', 'web', 'Web tasarımı', 'Web design', "Ziyaretçileriniz telefondan hizmetlerinizi karşılaştırabilsin, örnek işlerinizi inceleyip teklif isteyebilsin.", "Let visitors compare services, see your work and request a quote from their phone."],
    ['software-development', 'erp-lite', 'Özel yazılım', 'Custom software', "Satış, stok ve tahsilatı tek panelde topluyoruz. Ekibiniz güncel rakamları görmek için ayrı dosyaları karşılaştırmak zorunda kalmıyor.", "See sales, stock and payments in one dashboard without piecing together figures from separate spreadsheets."],
    ['web-application-development', 'application', 'Web uygulamaları', 'Web applications', "Müşterileriniz siparişlerini kendi hesaplarından takip edebilsin, ekibiniz talepleri tek ekrandan yanıtlayabilsin.", "Give customers a place to check orders and your team one inbox for requests."],
    ['business-automation', 'automation', 'İş otomasyonu', 'Workflow automation', "Onaylanan teklif otomatik olarak iş emrine dönüşsün. Ekibiniz aynı bilgileri ikinci kez girmesin.", "Turn approved quotes into work orders automatically so your team only enters the details once."],
    ['ui-ux-design', 'hotel', 'Arayüz tasarımı', 'UI/UX design', "Rezervasyon ve ödeme ekranlarını önce prototipte test ediyor, kullanıcıyı yavaşlatan adımları kaldırıyoruz.", "We test booking and checkout prototypes to spot and remove unnecessary steps before development."],
  ].map(([slug, preview, title, name, summary, description]) => ({
    tr, slug, preview, title: tr ? title : name, summary: tr ? summary : description,
    previewImage: '/editorial/project-' + preview + '.webp',
    href: withLocale(slug === 'logo' ? '/logo' : '/services/' + slug, locale),
  }))
}

type Service = ReturnType<typeof offerings>[number]

function ServicePreview({ service, sizes }: { service: Service; sizes: string }) {
  if (service.preview === 'logo-diagram') {
    return (
      <div className="flex size-full items-center justify-center p-3 text-foreground sm:p-6">
        <LogoConstruction tr={service.tr} className="h-full w-auto max-w-full" />
      </div>
    )
  }

  if (service.preview === 'automation') {
    return (
      <div className="flex size-full items-center justify-center p-2 text-foreground sm:p-6">
        <WorkflowDiagram tr={service.tr} className="size-full" />
      </div>
    )
  }

  return (
    <Image
      src={service.previewImage ?? ''}
      alt={service.title}
      fill
      sizes={sizes}
      className="object-contain"
    />
  )
}

export function ServicesIndex({ locale }: { locale: Locale }) {
  const tr = locale === 'tr'
  const services = offerings(locale)
  const [active, setActive] = useState(0)
  const [openIndex, setOpenIndex] = useState(-1)
  const [visited, setVisited] = useState<Set<number>>(() => new Set())
  const current = services[active]

  return (
    <section id="services" aria-labelledby="hizmetler-baslik" className="border-t border-line py-16 md:py-24 lg:py-28">
      <div className="shell">
        <Reveal className="grid gap-5 lg:grid-cols-12 lg:items-end">
          <h2 id="hizmetler-baslik" className="type-section lg:col-span-6">
            {tr ? 'Hizmetler' : 'Services'}
          </h2>
          <p className="type-body max-w-[27rem] text-muted-foreground lg:col-span-5 lg:col-start-8">
            {tr ? "İlk web sitenizi kurarken de sipariş takibini yenilerken de tasarım ve yazılım için aynı ekiple çalışırsınız." : "Whether you’re launching your first website or rethinking how you track orders, one team handles both design and development."}
          </p>
        </Reveal>

        {/* Desktop: editorial index with live preview */}
        <div className="mt-12 hidden lg:mt-16 lg:grid lg:grid-cols-12 lg:gap-x-10">
          <ul className="lg:col-span-7">
            {services.map((service, index) => {
              const isActive = index === active
              return (
                <li key={service.slug} className="border-t border-line last:border-b">
                  <Link
                    href={service.href}
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    className="group flex min-h-[88px] items-center justify-between gap-6 py-5"
                  >
                    <span
                      className={cn(
                        'text-[clamp(1.65rem,2.6vw,2.4rem)] font-medium leading-[1.05] tracking-[-0.035em] transition-colors duration-200',
                        isActive ? 'text-foreground' : 'text-foreground/50 group-hover:text-foreground',
                      )}
                    >
                      {service.title}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.25}
                      className={cn(
                        'size-6 shrink-0 transition-[transform,color] duration-200 ease-out',
                        isActive ? 'text-foreground' : '-translate-x-1 translate-y-1 text-subtle',
                      )}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="lg:col-span-5">
            <div className="sticky top-[112px]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-surface">
                {services.map((service, index) => (
                  <div
                    key={service.slug}
                    aria-hidden={index !== active}
                    className={cn(
                      'absolute inset-0 transition-[opacity,transform] duration-500 ease-out',
                      index === active ? 'scale-100 opacity-100' : 'scale-[1.02] opacity-0',
                    )}
                  >
                    <ServicePreview service={service} sizes="(min-width: 1024px) 36vw, 90vw" />
                  </div>
                ))}
              </div>
              <div className="mt-5 flex min-h-[5rem] items-start justify-between gap-6">
                <p key={current.slug} className="note-in max-w-[25rem] text-[15px] leading-relaxed text-muted-foreground">
                  {current.summary}
                </p>
                <ArrowLink href={current.href} className="shrink-0 text-[14px]">
                  {tr ? 'Ayrıntılar' : 'Details'}
                </ArrowLink>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: accessible accordion */}
        <ul className="mt-10 lg:hidden">
          {services.map((service, index) => {
            const isOpen = openIndex === index
            return (
              <li key={service.slug} className="border-t border-line last:border-b">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`hizmet-${service.slug}`}
                  onClick={() => {
                    setOpenIndex(isOpen ? -1 : index)
                    setVisited(previous => previous.has(index) ? previous : new Set(previous).add(index))
                  }}
                  className="flex min-h-[68px] w-full items-center justify-between gap-4 py-4 text-left"
                >
                  <span
                    className={cn(
                      'text-[clamp(1.4rem,5.4vw,1.8rem)] font-medium tracking-[-0.035em] transition-colors duration-200',
                      isOpen ? 'text-foreground' : 'text-foreground/70',
                    )}
                  >
                    {service.title}
                  </span>
                  <span className="relative inline-flex size-11 shrink-0 items-center justify-center text-subtle">
                    <Plus
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className={cn(
                        'absolute size-5 transition-[transform,opacity] duration-200',
                        isOpen ? 'rotate-45 opacity-0' : 'opacity-100',
                      )}
                    />
                    <Minus
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className={cn(
                        'absolute size-5 transition-opacity duration-200',
                        isOpen ? 'opacity-100' : 'opacity-0',
                      )}
                    />
                  </span>
                </button>
                <div
                  id={`hizmet-${service.slug}`}
                  inert={!isOpen}
                  className={cn(
                    'grid transition-[grid-template-rows] duration-300 ease-out',
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  )}
                >
                  <div className="overflow-hidden">
                    <div className={cn('pb-6 transition-opacity duration-300', isOpen ? 'opacity-100' : 'opacity-0')}>
                      <div
                        className={cn(
                          'relative overflow-hidden rounded-md bg-surface',
                          service.preview === 'logo-diagram' || service.preview === 'automation'
                            ? 'aspect-[4/3]'
                            : 'aspect-[16/10]',
                        )}
                      >
                        {visited.has(index) && <ServicePreview service={service} sizes="90vw" />}
                      </div>
                      <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{service.summary}</p>
                      <Link
                        href={service.href}
                        className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-foreground"
                      >
                        {tr ? 'Hizmeti incele' : 'Explore service'}
                        <ArrowUpRight className="size-4 text-subtle" strokeWidth={1.75} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
