import { PhoneLink } from "@/components/phone-link"
import Image from "next/image"
import { Sculpture } from "@/components/brand/sculpture"
import { LogoConstruction } from "@/components/editorial/diagrams"
import { pricingRates, startingPrice } from "@/lib/pricing-rates"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react"

import { AboutCards } from "@/components/about-cards"
import { ContactForm } from "@/components/contact-form"
import { CTASection } from "@/components/cta-section"
import { LogoBrandKitPanel } from "@/components/logo-brand-kit-panel"
import { LogoServiceCards } from "@/components/logo-service-cards"
import { LogoShowcase } from "@/components/logo-showcase"
import { LogoServiceDetails } from "@/components/logo-service-details"
import { logoServiceContent } from "@/lib/logo-service-content"
import { PortfolioLogoCard } from "@/components/portfolio-logo-card"
import { PageHeader } from "@/components/page-header"
import { PageJsonLd } from "@/components/page-json-ld"
import { PhilosophySection } from "@/components/philosophy-section"
import { ProjectListingCards } from "@/components/project-listing-cards"
import { ServiceDetailCards } from "@/components/service-detail-cards"
import { getWhatsAppHref } from "@/lib/contact-links"
import { withLocale, type Locale } from "@/lib/i18n"
import {
  getAboutPageContent,
  getApproachPageContent,
  getContactPageContent,
  getLogoPageContent,
  getProjectsPageContent,
  getServicesPageContent,
  getTestimonialsPageContent,
} from "@/lib/page-content"
import { getServices } from "@/lib/site-data"
import { getManagedLogoWorks, getManagedProjects } from "@/lib/content"

export function AboutPageContent({ locale }: { locale: Locale }) {
  const content = getAboutPageContent(locale)

  return (
    <>
      <PageJsonLd locale={locale} path="/about" />
      <PageHeader locale={locale} {...content.header} />
      <section className="relative pb-32">
        <div className="section-shell mb-12">
          <figure className="relative isolate aspect-[5/4] overflow-hidden rounded-lg bg-[radial-gradient(ellipse_at_35%_20%,#29405c,#101924_60%,#070a0f)] sm:aspect-[2/1]">
            <Image
              src="/editorial/project-erp-lite.webp"
              alt={locale === "tr" ? "Adakan ERP Lite satış ve stok paneli" : "Adakan ERP Lite sales and inventory dashboard"}
              width={1600} height={900} sizes="(min-width: 1200px) 660px, 75vw"
              className="absolute left-[5%] top-[8%] w-[78%] rounded-md shadow-2xl ring-1 ring-white/20 sm:top-[11%] sm:w-[58%]"
            />
            <Image
              src="/editorial/project-hotel.webp"
              alt={locale === "tr" ? "Butik otel web sitesi ve rezervasyon arayüzü" : "Boutique hotel website and booking interface"}
              width={1600} height={1039} sizes="(min-width: 1200px) 590px, 65vw"
              className="absolute right-[5%] bottom-[9%] w-[68%] rounded-md shadow-[0_16px_44px_#0007] ring-1 ring-white/15 sm:bottom-[11%] sm:w-[52%]"
            />
            <Image
              src="/editorial/tableflow-mobile.png"
              alt={locale === "tr" ? "TableFlow mobil restoran yönetimi" : "TableFlow mobile restaurant management"}
              width={390} height={844} sizes="(min-width: 1200px) 150px, 19vw"
              className="absolute bottom-[6%] left-[9%] w-[19%] rounded-[1.5vw] ring-[3px] ring-zinc-800 shadow-2xl sm:left-[32%] sm:w-[13%] sm:rounded-xl sm:ring-4"
            />
          </figure>
        </div>
        <AboutCards cards={content.cards} />
        <div className="section-shell mt-12">
          <h2 className="text-2xl font-bold">{locale === "tr" ? "Çalışmaları ve teslim kapsamını inceleyin" : "Review the work and delivery scope"}</h2>
          <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">{locale === "tr" ? "İnci Kuyumculuk, Z Grup İnşaat ve Salihoğulları Hafriyat için yayımlanan proje incelemelerinde arayüz kararlarını, teslim edilen işleri ve canlı siteleri görebilirsiniz. Projenizin kapsamını doğrudan bizimle görüşebilirsiniz." : "The İnci Kuyumculuk, Z Grup and Salihoğulları case studies show interface decisions, delivered work and links to the live websites. Contact us directly to discuss your project scope."}</p>
          <div className="mt-5 flex flex-wrap gap-6">
            <Link className="studio-link" href={withLocale("/projects", locale)}>{locale === "tr" ? "Proje incelemeleri" : "Case studies"}</Link>
            <Link className="studio-link" href={withLocale("/contact", locale)}>{locale === "tr" ? "Projenizi görüşün" : "Discuss your project"}</Link>
          </div>
        </div>
      </section>
      <PhilosophySection locale={locale} />
      <CTASection locale={locale} />
    </>
  )
}

export function ApproachPageContent({ locale }: { locale: Locale }) {
  const content = getApproachPageContent(locale)

  return (
    <>
      <PageJsonLd locale={locale} path="/approach" />
      <PageHeader locale={locale} {...content.header} />
      <section className="relative pb-16">
        <div className="section-shell space-y-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold">{content.processTitle}</h2>
            <p className="mt-3 text-muted-foreground">{content.processIntro}</p>
          </div>
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {content.process.map((step) => (
              <li key={step.phase} className="rounded-2xl border border-border/50 bg-card/25 p-6 backdrop-blur-md">
                <span className="text-xs font-semibold text-accent">{step.phase}</span>
                <h3 className="mt-2 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <PhilosophySection locale={locale} />
      <CTASection locale={locale} />
    </>
  )
}

export function ServicesPageContent({ locale }: { locale: Locale }) {
  const content = getServicesPageContent(locale)
  const services = getServices(locale)

  return (
    <>
      <PageJsonLd locale={locale} path="/services" />
      <PageHeader locale={locale} {...content.header} />
      <section className="relative pb-32">
        <div className="section-shell">
          <ServiceDetailCards locale={locale} details={content.details} />

          <div className="mt-12 rounded-2xl border border-border/50 bg-background/40 p-8">
            <h2 className="text-2xl font-bold">{content.detailsTitle}</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {services.map((service) => (
                <Link
                  key={service.title}
                  href={service.href}
                  className="rounded-full border border-border/50 px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-border/50 bg-card/25 p-8 backdrop-blur-md">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {(locale === "tr"
                ? [
                    {
                      step: "01",
                      title: "Keşif",
                      body: "Projenin hedefini, kullanıcıları ve kısıtları anlamak için kısa bir görüşme yapıyoruz.",
                    },
                    {
                      step: "02",
                      title: "Kapsam",
                      body: "İhtiyaçlar netleşince kapsamı, takvimi ve teklifi yazılı olarak paylaşıyoruz.",
                    },
                    {
                      step: "03",
                      title: "Tasarım & Geliştirme",
                      body: "Haftalar içinde teslim edeceğimiz çalışmaları paylaşıyor, geri bildirim alıyoruz.",
                    },
                    {
                      step: "04",
                      title: "Yayın",
                      body: "Teknik kurulum, domain yönlendirme ve yayın sonrası destek dahil teslim yapıyoruz.",
                    },
                  ]
                : [
                    {
                      step: "01",
                      title: "Discovery",
                      body: "A short call to understand your goals, users, and constraints.",
                    },
                    {
                      step: "02",
                      title: "Scope",
                      body: "Once the requirements are clear, we share a written scope, timeline and proposal.",
                    },
                    {
                      step: "03",
                      title: "Design & Build",
                      body: "We share deliverables week by week and collect feedback.",
                    },
                    {
                      step: "04",
                      title: "Launch",
                      body: "Delivery includes technical setup, domain routing, and post-launch support.",
                    },
                  ]
              ).map((item) => (
                <div key={item.step} className="space-y-2">
                  <span className="font-mono text-xs text-accent">{item.step}</span>
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-border/50 bg-card/25 p-8 backdrop-blur-md">
            <p className="max-w-2xl text-muted-foreground">
              {locale === "tr"
                ? "Logo ve web sitesi paketlerini ayrı inceleyin. Yazılım ürünleri kurulum bedeli + aylık bakım yapısıyla teklif edilir."
                : "Explore logo and website packages separately. Software products are quoted as setup plus monthly maintenance."}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {(locale === "tr"
                ? [
                    { service: "Logo Tasarımı", range: startingPrice(pricingRates.logo[0], "tr") },
                    { service: "Web siteleri", range: startingPrice(pricingRates.web[0], "tr") },
                    { service: "Yazılım ürünleri", range: "Teklif alın" },
                  ]
                : [
                    { service: "Logo Design", range: startingPrice(pricingRates.logo[0], "en") },
                    { service: "Websites", range: startingPrice(pricingRates.web[0], "en") },
                    { service: "Software products", range: "Request a quote" },
                  ]
              ).map((item) => (
                <div key={item.service} className="rounded-xl border border-border/40 bg-background/35 p-5">
                  <p className="text-sm text-muted-foreground">{item.service}</p>
                  <p className="mt-2 text-xl font-bold">{item.range}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CTASection locale={locale} />
    </>
  )
}

export async function ProjectsPageContent({ locale }: { locale: Locale }) {
  const content = getProjectsPageContent(locale)
  const [projects, logoWorks] = await Promise.all([getManagedProjects(locale), getManagedLogoWorks(locale)])

  return (
    <>
      <PageJsonLd
        locale={locale}
        path="/projects"
        items={[
          ...projects.map((project) => ({
            type: "CreativeWork" as const,
            name: project.title,
            description: project.description,
            url: project.href,
            image: project.coverImage,
          })),
          ...logoWorks.map((work) => ({
            type: "ImageObject" as const,
            name: work.title,
            description: work.description,
            image: work.logoImage,
          })),
        ]}
      />
      <PageHeader locale={locale} {...content.header} />
      <section className="relative pb-32">
        <div className="section-shell">
          <ProjectListingCards projects={projects} locale={locale} />
        </div>

        <div className="section-shell mt-20">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
                {locale === "tr" ? "Logo tasarımları ve varyasyonları" : "Logo designs and variations"}
              </h2>
              <p className="mt-4 text-muted-foreground">
                {locale === "tr"
                  ? "Logo çalışmalarını sembol, yazılı kullanım ve açık/koyu varyasyonlarıyla gösteriyoruz."
                  : "Logo work is presented through symbols, wordmarks and light/dark variations."}
              </p>
            </div>
            <Link
              href={locale === "tr" ? "/logo" : "/en/logo"}
              className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {locale === "tr" ? "Logo sayfasını aç" : "Open logo page"}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {logoWorks.map((work) => (
              <PortfolioLogoCard key={work.title} work={work} />
            ))}
          </div>
        </div>

        <div className="section-shell mt-12">
          <Link
            href={content.cta.href}
            className="group inline-flex items-center gap-2 rounded-full border border-border/50 px-6 py-3 text-sm text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
          >
            {content.cta.label}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </section>
      <CTASection locale={locale} />
    </>
  )
}

export async function LogoPageContent({ locale }: { locale: Locale }) {
  const content = getLogoPageContent(locale)
  const logoWorks = await getManagedLogoWorks(locale)

  return (
    <>
      <PageJsonLd
        locale={locale}
        path="/logo"
        faqs={logoServiceContent[locale].faqs}
        items={logoWorks.map((work) => ({
          type: "ImageObject",
          name: work.title,
          description: work.description,
          image: work.logoImage,
        }))}
      />
      <PageHeader locale={locale} {...content.header} />
      <section className="relative pb-32">
        <div className="section-shell">
          <LogoServiceCards sections={content.sections} />

          <div className="mt-12 overflow-hidden rounded-3xl border border-border/50 bg-background/40 p-8 premium-border md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
                  {locale === "tr" ? "Farklı zeminlerde aynı logo" : "One logo across different backgrounds"}
                </h2>
                <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
                  {locale === "tr"
                    ? "Açık ve koyu zeminlerde kullanılacak logo versiyonlarını hazırlıyoruz. Kartvizit, antetli kağıt ve sosyal medya şablonu hizmete dahil değildir."
                    : "We prepare logo versions for light and dark backgrounds. Business cards, letterheads and social media templates are not included."}
                </p>
              </div>
              <LogoBrandKitPanel locale={locale} />
            </div>
          </div>
        </div>
        <div className="section-shell mb-16 grid gap-5 sm:grid-cols-2">
          <div className="stage grain relative aspect-square overflow-hidden rounded-md"><Sculpture /></div>
          <div className="grid aspect-square place-items-center rounded-md bg-surface p-6"><LogoConstruction tr={locale === "tr"} /></div>
        </div>
        <LogoShowcase locale={locale} works={logoWorks} />
        <LogoServiceDetails locale={locale} />
      </section>
      <CTASection locale={locale} />
    </>
  )
}

export function ContactPageContent({ locale }: { locale: Locale }) {
  const content = getContactPageContent(locale)

  return (
    <>
      <PageJsonLd locale={locale} path="/contact" />
      <PageHeader locale={locale} {...content.header} />
      <section className="relative pb-32">
        <div className="section-shell grid gap-8 lg:grid-cols-3">
          <div className="premium-border rounded-2xl border border-border/50 bg-card/25 p-8 backdrop-blur-md lg:col-span-2">
            <h2 className="text-3xl font-bold">{content.noteTitle}</h2>
            <p className="mt-4 text-muted-foreground">{content.noteDescription}</p>

            <div className="mt-4 text-lg"><PhoneLink locale={locale} /></div>
            <div className="mt-8">
              <ContactForm locale={locale} />
            </div>

            <div className="mt-8 border-t border-border/30 pt-6">
              <p className="mb-4 text-sm text-muted-foreground">{locale === "tr" ? "Ya da doğrudan ulaş:" : "Or reach us directly:"}</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={content.emailHref}
                  className="inline-flex items-center gap-2 rounded-full border border-border/50 px-5 py-2.5 text-sm text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <ArrowRight className="h-4 w-4" />
                  {content.emailLabel}
                </a>
                <a
                  href={getWhatsAppHref(locale)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={content.messagingLabel}
                  className="inline-flex items-center gap-2 rounded-full border border-border/50 px-5 py-2.5 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <MessageCircle className="h-4 w-4" />
                  {content.messagingLabel}
                </a>
              </div>
            </div>

            <div className="mt-8 border-t border-border/30 pt-6">
              <div className="flex flex-wrap gap-2">
                {content.tags.map((item) => (
                  <span key={item} className="rounded-full border border-border/40 bg-background/35 px-3 py-1.5 text-xs text-muted-foreground">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {content.options.map((option) => (
              <Link
                key={option.title}
                href={option.href}
                className="flex items-center gap-4 rounded-2xl border border-border/50 bg-card/25 p-6 transition-colors hover:border-accent/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <option.icon className="h-5 w-5 text-accent" />
                <span>
                  <span className="block text-sm text-muted-foreground">{option.title}</span>
                  <span className="font-medium">{option.value}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function TestimonialsPageContent({ locale }: { locale: Locale }) {
  const content = getTestimonialsPageContent(locale)

  return (
    <>
      <PageJsonLd locale={locale} path="/testimonials" />
      <PageHeader locale={locale} {...content.header} />
      <section className="relative pb-32">
        <div className="section-shell max-w-3xl">
          <div className="rounded-2xl border border-border/50 bg-card/25 p-8 backdrop-blur-md">
            <h2 className="text-2xl font-bold">
              {locale === "tr" ? "Yorum yerine iş" : "Work instead of words"}
            </h2>
            <p className="mt-3 text-muted-foreground">
              {locale === "tr"
                ? "Genç bir stüdyoyuz; referans sayfamız henüz yazılı müşteri yorumlarıyla dolu değil. Bu yüzden ne yaptığımızı sözle değil, teslim ettiğimiz işlerle göstermeyi tercih ediyoruz. Vaka çalışmalarımızda süreç, verilen kararlar ve sonuçlar şeffaf biçimde yer alır."
                : "We are a young studio; this page does not have a wall of written quotes yet. So instead of telling, we prefer to show: our case studies lay out the process, the decisions, and the outcome in the open."}
            </p>
            <p className="mt-3 text-muted-foreground">
              {locale === "tr"
                ? "Çalıştığımız iş ortaklarından yazılı izinli referanslar geldikçe bu sayfaya ekleyeceğiz. Ara sıra tekrar bakmanız yeterli."
                : "As partners send written, approved references, we will add them here. It is worth checking back once in a while."}
            </p>
            <div className="mt-6">
              <Link
                href={withLocale("/projects", locale)}
                className="group inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/5 px-6 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                {locale === "tr" ? "Vaka çalışmalarını gör" : "View case studies"}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <CTASection locale={locale} />
    </>
  )
}
