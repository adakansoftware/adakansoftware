import { pricingRates, startingPrice } from "./pricing-rates.ts"
import { vanServiceContent } from "./van-service-page.ts"
import type { Locale } from "@/lib/i18n"

export type RouteMetadataKey =
  | "home"
  | "istanbulSoftwareCompany"
  | "vanSoftwareCompany"
  | "about"
  | "approach"
  | "blog"
  | "careers"
  | "contact"
  | "demos"
  | "logo"
  | "privacy"
  | "pricing"
  | "pricingLogo"
  | "pricingWeb"
  | "pricingSoftware"
  | "projects"
  | "services"
  | "terms"
  | "testimonials"

type MetadataContent = {
  title: string
  description: string
  keywords?: string[]
}

export const routeMetadataContent: Record<RouteMetadataKey, Record<Locale, MetadataContent>> = {
  vanSoftwareCompany: { tr: vanServiceContent.tr.seo, en: vanServiceContent.en.seo },
  pricingLogo: {
    tr: { title: "Logo Tasarımı Paketleri ve Fiyatları", description: "Temel, Standart ve Premium logo tasarımı paketlerini karşılaştırın. Konsept, revizyon, logo varyasyonları ve dosya teslim kapsamını inceleyin." },
    en: { title: "Logo Design Packages and Pricing", description: "Compare Basic, Standard and Premium logo design packages. Review concepts, revision rounds, logo variations and the files included in each package." },
  },
  pricingWeb: {
    tr: { title: "Web Sitesi Paketleri ve Fiyatları", description: `${startingPrice(pricingRates.web[0], "tr")} başlayan web sitesi paketleri. Sayfa sınırlarını, içerik yönetimini, dil seçeneklerini ve SEO teslim kapsamını karşılaştırın.` },
    en: { title: "Website Packages and Pricing", description: `Website packages ${startingPrice(pricingRates.web[0], "en").toLowerCase()}. Compare page limits, content management, languages and SEO deliverables.` },
  },
  pricingSoftware: {
    tr: { title: "CRM, ERP Lite ve TableFlow İçin Teklif Alın", description: "CRM, yakında sunulacak ERP Lite ve TableFlow pilotu için teklif alın. Kurulum, veri aktarımı, eğitim ve aylık bakım kapsamını ayrı inceleyin." },
    en: { title: "CRM, ERP Lite and TableFlow Quotes", description: "Request a quote for CRM, upcoming ERP Lite or the TableFlow pilot. Explore setup, data migration, training and monthly maintenance as separate scopes." },
  },
  home: {
    tr: {
      title: "Yazılım Şirketi, Web ve Logo Tasarımı",
      description:
        "Adakan Software; İstanbul, Van ve Türkiye genelindeki işletmelere özel yazılım, web sitesi ve logo tasarımı sunar. Hizmetleri ve paket kapsamlarını inceleyin.",
      keywords: ["yazılım şirketi", "yazılım firması", "özel yazılım geliştirme", "web tasarım ajansı", "kurumsal web sitesi", "Next.js geliştirme", "UI UX tasarımı", "İstanbul yazılım şirketi"],
    },
    en: {
      title: "Software, Web and Logo Design",
      description:
        "Adakan Software provides custom software, websites and logo design for businesses in Turkey and international teams. Explore services and package scopes.",
      keywords: ["software development company", "custom software development", "web design agency", "corporate website", "Next.js development", "UI UX design", "Istanbul software company"],
    },
  },
  about: {
    tr: {
      title: "Yazılım ve Tasarım Stüdyosu Hakkında",
      description: "İstanbul merkezli yazılım ve tasarım stüdyomuz; strateji, UI/UX, web geliştirme ve logo tasarımını tek ekipte birleştirir.",
      keywords: ["yazılım stüdyosu", "İstanbul yazılım firması", "dijital ürün ajansı", "web geliştirme ekibi"],
    },
    en: {
      title: "About Our Software and Design Studio",
      description: "Our Istanbul software and design studio brings strategy, UI/UX, web development and logo design together in one team.",
      keywords: ["software studio", "Istanbul software company", "digital product agency", "web development team"],
    },
  },
  approach: {
    tr: {
      title: "Yazılım Projelerinde Çalışma Yaklaşımımız",
      description: "Önce strateji, sonra zanaat. Adakan Software tasarım kararlarını marka, kullanıcı ve sürdürülebilirlik odağında kurar.",
    },
    en: {
      title: "Our Software Project Approach",
      description: "Strategy first, craft second. Adakan Software builds design decisions around brand, users, and long-term sustainability.",
    },
  },
  blog: {
    tr: {
      title: "Logo Tasarımı, Yazılım ve Web Rehberleri",
      description: "Logo tasarımı, dosya teslimi, özel yazılım, kurumsal web sitesi, Next.js, teknik SEO ve performans hakkında uygulamaya dönük rehberler.",
      keywords: ["yazılım rehberi", "özel yazılım", "web uygulaması", "Next.js SEO", "kurumsal web sitesi"],
    },
    en: {
      title: "Logo Design, Software and Web Guides",
      description: "Practical guides to logo design, file delivery, custom software, corporate websites, Next.js, technical SEO and web performance.",
      keywords: ["software development guides", "custom software", "web application", "Next.js SEO", "corporate website"],
    },
  },
  careers: {
    tr: {
      title: "Kariyer",
      description: "Adakan Software ile tasarım, logo tasarımı ve dijital ürün geliştirme odağında çalışma fırsatlarını keşfedin.",
    },
    en: {
      title: "Careers",
      description: "Explore opportunities to work with Adakan Software on design, logo design, and digital product delivery.",
    },
  },
  contact: {
    tr: {
      title: "Yazılım ve Web Projesi İçin İletişim",
      description: "Özel yazılım, kurumsal web sitesi, UI/UX veya logo tasarımı projenizin kapsamını ve teklif sürecini birlikte netleştirelim.",
      keywords: ["yazılım projesi teklifi", "web sitesi teklifi", "yazılım firması iletişim", "web tasarım ajansı İstanbul"],
    },
    en: {
      title: "Contact for Software and Web Projects",
      description: "Get in touch with Adakan Software about your new website, logo design, or digital product project.",
      keywords: ["software project quote", "website quote", "software company contact", "Istanbul web design agency"],
    },
  },
  istanbulSoftwareCompany: {
    tr: {
      title: "İstanbul Yazılım Şirketi ve Web Tasarım",
      description: "İstanbul merkezli Adakan Software; özel yazılım, web uygulaması, kurumsal web sitesi, Next.js, UI/UX ve iş otomasyonu hizmetleri sunar.",
      keywords: ["İstanbul yazılım şirketi", "İstanbul yazılım firması", "özel yazılım İstanbul", "İstanbul web tasarım", "web uygulaması geliştirme"],
    },
    en: {
      title: "Istanbul Software Company and Web Design",
      description: "Istanbul-based Adakan Software delivers custom software, web applications, corporate websites, Next.js development, UI/UX and business automation.",
      keywords: ["Istanbul software company", "custom software Istanbul", "Istanbul web design", "web application development", "Next.js agency"],
    },
  },
  demos: {
    tr: {
      title: "Canlı Web Sitesi Demoları",
      description: "Adakan Software tarafından tasarlanan diş kliniği, kurumsal hizmet ve farklı sektörlere yönelik canlı web sitesi demolarını inceleyin.",
      keywords: ["web sitesi demo", "kurumsal web sitesi örnekleri", "diş kliniği web sitesi", "Next.js demo", "web tasarım örnekleri"],
    },
    en: {
      title: "Live Website Demos",
      description: "Explore live website demos designed by Adakan Software for dental clinics, corporate services, and businesses across different industries.",
      keywords: ["website demos", "corporate website examples", "dental clinic website", "Next.js demos", "web design examples"],
    },
  },
  logo: {
    tr: {
      title: "Logo Tasarımı Hizmeti ve Vektörel Logo",
      description: "İşletmenize özel logo tasarımı: konsept, revizyon, açık/koyu versiyon ve SVG/PNG teslimi. Logo örneklerini, Temel, Standart ve Premium paketleri inceleyin.",
      keywords: ["logo tasarımı", "logo fiyatları", "vektörel logo", "logo varyasyonları"],
    },
    en: {
      title: "Logo Design Services and Vector Logos",
      description: "Custom logo design with concepts, revision rounds, light/dark versions and SVG/PNG files. Explore logo examples and Basic, Standard and Premium packages.",
      keywords: ["logo design", "logo pricing", "vector logo", "logo variations"],
    },
  },
  privacy: {
    tr: {
      title: "Gizlilik",
      description: "Adakan Software web sitesinde paylaşılan iletişim bilgilerinin nasıl işlendiğine dair özet gizlilik bilgileri.",
    },
    en: {
      title: "Privacy",
      description: "Information about Adakan Software privacy practices, data use, and communication processes.",
    },
  },
  pricing: {
    tr: {
      title: "Logo, Web Sitesi ve Yazılım Paketleri",
      description: "Logo tasarımı ve web sitesi paketlerinin fiyatlarını, CRM, ERP Lite ve TableFlow için kurulum + aylık bakım modelini inceleyin.",
      keywords: ["yazılım fiyatları", "web tasarım fiyatları", "kurumsal web sitesi fiyatı", "özel yazılım maliyeti", "UI UX fiyatları"],
    },
    en: {
      title: "Logo, Website and Software Packages",
      description: "Compare logo and website package prices and request setup plus monthly maintenance quotes for CRM, ERP Lite and TableFlow.",
      keywords: ["software development pricing", "web design pricing", "corporate website cost", "custom software cost", "UI UX pricing"],
    },
  },
  projects: {
    tr: {
      title: "Yazılım ve Web Tasarım Projeleri",
      description: "Kurumsal web sitesi, Next.js geliştirme, UI/UX, logo tasarımı alanlarındaki seçili projelerimizi ve canlı işleri inceleyin.",
      keywords: ["yazılım projeleri", "web tasarım örnekleri", "Next.js projeleri", "kurumsal web sitesi örnekleri", "UI UX portfolyo"],
    },
    en: {
      title: "Software and Web Design Projects",
      description: "Selected examples of web design, logo design, and digital product development work.",
      keywords: ["software projects", "web design portfolio", "Next.js projects", "corporate website examples", "UI UX portfolio"],
    },
  },
  services: {
    tr: {
      title: "Yazılım Geliştirme ve Web Tasarım Hizmetleri",
      description: "Özel yazılım, kurumsal web tasarımı, Next.js frontend, UI/UX, mobil arayüz, SEO altyapısı, logo tasarımı hizmetleri.",
      keywords: ["özel yazılım geliştirme", "web yazılım hizmetleri", "kurumsal web tasarım", "Next.js geliştirme", "frontend geliştirme", "UI UX tasarım", "mobil uygulama arayüzü"],
    },
    en: {
      title: "Software Development and Web Design Services",
      description: "Premium web design, logo design, UI/UX, and frontend development services.",
      keywords: ["custom software development", "web development services", "corporate web design", "Next.js development", "frontend development", "UI UX design"],
    },
  },
  terms: {
    tr: {
      title: "Kullanım Şartları",
      description: "Adakan Software web sitesinin genel kullanım şartlarına dair özet bilgiler.",
    },
    en: {
      title: "Terms",
      description: "Adakan Software website terms, service scope, and limitations of responsibility.",
    },
  },
  testimonials: {
    tr: {
      title: "Referanslar",
      description: "Adakan Software referansları ve vaka çalışmaları. İş ortaklarımızdan gelen geri bildirimler ve teslim edilen projeler.",
    },
    en: {
      title: "Testimonials",
      description: "References and case studies from Adakan Software. Partner feedback and delivered projects.",
    },
  },
}
