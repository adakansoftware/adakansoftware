import { getLocalSoftwarePage } from "./local-service-page.ts"
import { pricingRates, startingPrice } from "./pricing-rates.ts"
import { vanServiceContent } from "./van-service-page.ts"
import type { Locale } from "@/lib/i18n"

export type RouteMetadataKey =
  | "hevrenix"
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
  hevrenix: {
    tr: { title: "Hevrenix | İşletme Otomasyonu", description: "Hevrenix ile barkodlu stok, hızlı satış, toptan sipariş, fatura ve cari hesapları tek panelden yönetin. İşletmenize göre kurulum teklifi alın." },
    en: { title: "Hevrenix | Business Automation", description: "Manage barcode inventory, retail and wholesale sales, invoices and customer accounts with Hevrenix by Adakan Software. Request a setup quote." },
  },
  vanSoftwareCompany: { tr: vanServiceContent.tr.seo, en: vanServiceContent.en.seo },
  pricingLogo: {
    tr: { title: "Logo Tasarım Fiyatları ve Paket Karşılaştırması", description: `${startingPrice(pricingRates.logo[0], "tr")} başlayan logo tasarım paketlerini konsept ve revizyon sayısına göre karşılaştırın. SVG, PNG ve kaynak dosya teslim koşullarını görün.` },
    en: { title: "Logo Design Packages and Pricing", description: "Compare Basic, Standard and Premium logo design packages. Review concepts, revision rounds, logo variations and the files included in each package." },
  },
  pricingWeb: {
    tr: { title: "Web Sitesi Yaptırma Fiyatları ve Paketleri", description: `${startingPrice(pricingRates.web[0], "tr")} başlayan web sitesi paketlerinde sayfa sayısını, yönetim panelini ve dil seçeneklerini karşılaştırın. Tüm paketlere teknik SEO ve iki revizyon turu dahil.` },
    en: { title: "Website Packages and Pricing", description: `Website packages ${startingPrice(pricingRates.web[0], "en").toLowerCase()}. Compare page limits, content management, languages and SEO deliverables.` },
  },
  pricingSoftware: {
    tr: { title: "CRM Kurulumu ve Özel Yazılım İçin Teklif", description: "CRM ve özel yazılım teklifinde veri aktarımı, kullanıcı rolleri ve eğitim kapsamını belirleyin. Kurulum bedeli ile aylık bakım giderlerini ayrı değerlendirin." },
    en: { title: "CRM, Hevrenix and TableFlow Quotes", description: "Request a quote for CRM, Hevrenix or the TableFlow pilot. Explore setup, data migration, training and monthly maintenance as separate scopes." },
  },
  home: {
    tr: {
      title: "Özel Yazılım, Web Tasarım ve Logo Tasarımı",
      description:
        "İstanbul merkezli Adakan Software, Türkiye genelinde kurumsal web siteleri, özel yazılım ve logo tasarımı sunuyor. Projeleri ve başlangıç fiyatlarını inceleyin.",
      keywords: ["yazılım şirketi", "yazılım firması", "özel yazılım geliştirme", "web tasarım ajansı", "kurumsal web sitesi", "Next.js geliştirme", "UI UX tasarımı", "İstanbul yazılım şirketi"],
    },
    en: {
      title: "Custom Software, Web and Logo Design",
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
      description: "Web tasarım ve yazılım projelerinde hedefleri nasıl belirliyoruz? Kullanıcı ihtiyaçlarının tasarım kararlarına ve proje kapsamına nasıl yön verdiğini görün.",
    },
    en: {
      title: "Our Software Project Approach",
      description: "Strategy first, craft second. Adakan Software builds design decisions around brand, users, and long-term sustainability.",
    },
  },
  blog: {
    tr: {
      title: "Web Sitesi ve Yazılım Satın Alma Rehberleri",
      description: "Web sitesi bütçesi, özel yazılım seçimi ve logo teslimi hakkında pratik rehberler. Kuyumcu, hafriyat ve restoran projelerinden örneklerle karar verin.",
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
      title: "Web Tasarım ve Özel Yazılım Teklifi Alın",
      description: "Web sitesi, özel yazılım, arayüz veya logo tasarımı için fiyat teklifi isteyin. İhtiyacınızı ve hedeflediğiniz teslim tarihini Adakan Software ile paylaşın.",
      keywords: ["yazılım projesi teklifi", "web sitesi teklifi", "yazılım firması iletişim", "web tasarım ajansı İstanbul"],
    },
    en: {
      title: "Contact for Software and Web Projects",
      description: "Get in touch with Adakan Software about your new website, logo design, or digital product project.",
      keywords: ["software project quote", "website quote", "software company contact", "Istanbul web design agency"],
    },
  },
  istanbulSoftwareCompany: { tr: getLocalSoftwarePage("tr").seo, en: getLocalSoftwarePage("en").seo },
  demos: {
    tr: {
      title: "Web Sitesi Demoları ve Adisyon Arayüzü",
      description: "Diş kliniği ve hafriyat firması web sitesi örneklerini canlı inceleyin. Restoranlar için TableFlow pilotunda adisyon ve sipariş arayüzünü deneyin.",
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
      title: "İşletmelere Özel Vektörel Logo Tasarımı",
      description: "Markanıza özel logo yaptırmak için tasarım örneklerini inceleyin. Açık ve koyu zeminde kullanım, SVG ve PNG dosyaları ile revizyon seçeneklerini karşılaştırın.",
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
      title: "Web Tasarım, Logo ve Yazılım Fiyatları",
      description: "Web sitesi ve logo tasarım paketlerinin başlangıç fiyatlarını karşılaştırın. Özel yazılım teklifinde kurulum ve aylık bakımın nasıl ayrıldığını öğrenin.",
      keywords: ["yazılım fiyatları", "web tasarım fiyatları", "kurumsal web sitesi fiyatı", "özel yazılım maliyeti", "UI UX fiyatları"],
    },
    en: {
      title: "Logo, Website and Software Packages",
      description: "Compare logo and website package prices and request setup plus monthly maintenance quotes for CRM, Hevrenix and TableFlow.",
      keywords: ["software development pricing", "web design pricing", "corporate website cost", "custom software cost", "UI UX pricing"],
    },
  },
  projects: {
    tr: {
      title: "Web Tasarım Örnekleri ve Yazılım Projeleri",
      description: "İnci Kuyumculuk için hazırladığımız ürün kataloğunu, Salihoğulları Hafriyat ve Z Grup İnşaat için geliştirdiğimiz kurumsal web sitelerini inceleyin.",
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
      description: "Web sitenizden gelen teklifleri ekibinizin yönetim paneline bağlayın. Web tasarım, özel yazılım ve arayüz hizmetlerimizin birlikte nasıl çalıştığını görün.",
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
