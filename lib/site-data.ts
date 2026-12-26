import type { Locale } from "@/lib/i18n"
import { withLocale } from "@/lib/i18n"

export const servicesByLocale = {
  tr: [
    {
      title: "Web Tasarım",
      href: "/services/web-development",
      description: "Markanın değerini ilk ekranda hissettiren, hızlı, erişilebilir ve dönüşüm odaklı web siteleri tasarlarız.",
      tags: ["Kurumsal site", "Landing page", "E-ticaret"],
    },
    {
      title: "Logo Tasarımı",
      href: "/logo",
      description: "Farklı boyutlarda kullanılabilen, açık ve koyu zeminlere uygun logolar tasarlarız.",
      tags: ["Logo", "Varyasyonlar", "SVG/PNG"],
    },
    {
      title: "UI/UX Tasarım",
      href: "/services/ui-ux-design",
      description: "Karmaşık akışları sadeleştirir, kullanıcıların ürünü anlamasını ve tekrar kullanmasını kolaylaştırırız.",
      tags: ["SaaS", "Panel", "Mobil uygulama"],
    },
    {
      title: "Özel Yazılım",
      href: "/services/software-development",
      description: "İş süreçlerinize uygun web uygulamaları, yönetim panelleri, API entegrasyonları ve otomasyonlar geliştiririz.",
      tags: ["Web uygulaması", "API", "Otomasyon"],
    },
    {
      title: "Frontend Geliştirme",
      href: "/services/nextjs-development",
      description: "Tasarımları performanslı, responsive ve sürdürülebilir Next.js arayüzlerine dönüştürürüz.",
      tags: ["Next.js", "Animasyon", "Performans"],
    },
    {
      title: "Web Uygulaması",
      href: "/services/web-application-development",
      description: "SaaS, portal, yönetim paneli ve operasyon araçlarını güvenli, hızlı ve ölçeklenebilir web uygulamalarına dönüştürürüz.",
      tags: ["SaaS", "Portal", "Yönetim paneli"],
    },
    {
      title: "İş Otomasyonu",
      href: "/services/business-automation",
      description: "Tekrarlayan veri, onay, bildirim ve raporlama adımlarını izlenebilir yazılım akışlarıyla otomatikleştiririz.",
      tags: ["Otomasyon", "Entegrasyon", "Raporlama"],
    },
  ],
  en: [
    {
      title: "Web Design",
      href: "/services/web-development",
      description: "We design fast, accessible, conversion-focused websites that communicate your value from the first screen.",
      tags: ["Corporate site", "Landing page", "E-commerce"],
    },
    {
      title: "Logo Design",
      href: "/logo",
      description: "We design logos for different sizes and light or dark backgrounds.",
      tags: ["Logo", "Variations", "SVG/PNG"],
    },
    {
      title: "UI/UX Design",
      href: "/services/ui-ux-design",
      description: "We simplify complex flows and make products easier to understand, trust, and use again.",
      tags: ["SaaS", "Dashboard", "Mobile app"],
    },
    {
      title: "Custom Software",
      href: "/services/software-development",
      description: "We build web applications, admin dashboards, API integrations and automations around your business processes.",
      tags: ["Web apps", "API", "Automation"],
    },
    {
      title: "Frontend Development",
      href: "/services/nextjs-development",
      description: "We turn designs into performant, responsive, and maintainable Next.js interfaces.",
      tags: ["Next.js", "Animation", "Performance"],
    },
    {
      title: "Web Applications",
      href: "/services/web-application-development",
      description: "We turn SaaS products, portals, admin dashboards and operations tools into secure, fast and scalable web applications.",
      tags: ["SaaS", "Portal", "Admin dashboard"],
    },
    {
      title: "Business Automation",
      href: "/services/business-automation",
      description: "We automate repetitive data, approval, notification and reporting tasks with observable software workflows.",
      tags: ["Automation", "Integration", "Reporting"],
    },
  ],
} satisfies Record<Locale, Array<{ title: string; href: string; description: string; tags: string[] }>>

export const projectsByLocale = {
  tr: [
    {
      title: "İnci Kuyumculuk",
      href: "/projects/inci-kuyumculuk",
      liveUrl: "https://incikuyumculukvan.com",
      category: "Kuyumculuk ve ürün kataloğu",
      year: "2026",
      description: "İnci Kuyumculuk’un Van’daki mağazasını dijital bir vitrine taşıdık. Ziyaretçiler koleksiyonları inceleyip beğendikleri parçanın referansıyla mağazaya ulaşabiliyor.",
      color: "#b98c4b",
      coverImage: "/projects/optimized/inci-kuyumculuk.webp"
    },
    {
      title: "Z Grup İnşaat",
      href: "/projects/z-grup-insaat",
      liveUrl: "https://zgrupinsaat.com",
      category: "İnşaat ve hafriyat web sitesi",
      year: "2026",
      description: "Z Grup’un müşterileri kazı ve nakliyat hizmetlerini inceleyip benzer projeleri görebiliyor, aynı siteden teklif isteyebiliyor.",
      color: "#a00b00",
      coverImage: "/projects/z-grup-insaat-cover.png",
    },
    {
      title: "Salihoğulları Hafriyat",
      href: "/projects/salihogullari-hafriyat",
      liveUrl: "https://salihogullarihafriyat.com",
      category: "Hafriyat kurumsal web sitesi",
      year: "2026",
      description: "Adana’da iş makinesi arayanlar, sahaya uygun araçları filoda inceleyip doğrudan WhatsApp üzerinden firmaya ulaşabiliyor.",
      color: "#f59e0b",
      coverImage: "/projects/sallihogullari-hafriyat-cover.png",
    },
  ],
  en: [
    {
      title: "İnci Kuyumculuk",
      href: "/projects/inci-jewellery",
      liveUrl: "https://incikuyumculukvan.com",
      category: "Jewellery catalogue",
      year: "2026",
      description: "We built an online storefront for İnci Kuyumculuk in Van. Visitors can browse collections and share a product reference with the shop before visiting.",
      color: "#b98c4b",
      coverImage: "/projects/optimized/inci-kuyumculuk.webp"
    },
    {
      title: "Z Grup İnşaat",
      href: "/projects/z-group-construction",
      liveUrl: "https://zgrupinsaat.com",
      category: "Construction and excavation website",
      year: "2026",
      description: "Visitors can explore excavation and transport services, see similar jobs Z Grup has completed and request a quote in one place.",
      color: "#a00b00",
      coverImage: "/projects/z-grup-insaat-cover.png",
    },
    {
      title: "Salihoğulları Excavation",
      href: "/projects/salihogullari-excavation",
      liveUrl: "https://salihogullarihafriyat.com",
      category: "Construction services website",
      year: "2026",
      description: "Contractors in Adana can browse the fleet, find equipment suited to their site and contact the team directly on WhatsApp.",
      color: "#f59e0b",
      coverImage: "/projects/sallihogullari-hafriyat-cover.png",
    },
  ],
} satisfies Record<Locale, Array<{ title: string; href: string; liveUrl?: string; category: string; year: string; description: string; color: string; coverImage?: string }>>

export const demoExamplesByLocale = {
  tr: [
    {
      title: "TableFlow — adisyon ve sipariş arayüzü (pilot)",
      href: "https://tableflow-pos-ui.vercel.app/",
      category: "Adisyon ve sipariş arayüzü (pilot)",
      description: "Adisyon ve sipariş akışlarını gösteren pilot arayüz. Kurulum ve aylık bakım kapsamı ayrıca teklif edilir.",
      coverImage: "/demos/tableflow-pos-dashboard.png",
      color: "#ff5a1f",
    },
    {
      title: "Z Grup İnşaat Demo",
      href: "https://zgrupinsaat.com",
      category: "İnşaat ve hafriyat web sitesi",
      description: "Hafriyat, temel kazısı ve nakliyat hizmetlerini güçlü bir kurumsal anlatı ve teklif akışıyla sunan canlı demo.",
      coverImage: "/projects/z-grup-insaat-cover.png",
      color: "#a00b00",
    },
    {
      title: "Adakan Diş Kliniği Demo",
      href: "https://dental-demo-by-adakansoftware.vercel.app/",
      category: "Diş kliniği web sitesi",
      description: "Online randevu, tedavi anlatımı ve güven odaklı içerik yapısıyla hazırlanan modern diş kliniği demosu.",
      coverImage: "/demos/adakan-dental-clinic.png",
      color: "#8f887c",
    },
    {
      title: "Salihoğulları Hafriyat Demo",
      href: "https://salihogullarihafriyat.com",
      category: "Kurumsal demo",
      description: "Hafriyat ve iş makinesi hizmetleri için hazırlanmış canlı demo deneyimi.",
      coverImage: "/projects/sallihogullari-hafriyat-cover.png",
      color: "#f59e0b",
    },
  ],
  en: [
    {
      title: "TableFlow — bill and order interface (pilot)",
      href: "https://tableflow-pos-ui.vercel.app/",
      category: "Bill and order interface (pilot)",
      description: "A pilot interface demonstrating bill and order workflows. Setup and monthly maintenance are quoted separately.",
      coverImage: "/demos/tableflow-pos-dashboard.png",
      color: "#ff5a1f",
    },
    {
      title: "Z Grup Construction Demo",
      href: "https://zgrupinsaat.com",
      category: "Construction and excavation website",
      description: "A live corporate demo presenting excavation, foundation digging, transport services, and a focused quote journey.",
      coverImage: "/projects/z-grup-insaat-cover.png",
      color: "#a00b00",
    },
    {
      title: "Adakan Dental Clinic Demo",
      href: "https://dental-demo-by-adakansoftware.vercel.app/",
      category: "Dental clinic website",
      description: "A modern dental clinic demo with online booking, clear treatment content, and a trust-focused experience.",
      coverImage: "/demos/adakan-dental-clinic.png",
      color: "#8f887c",
    },
    {
      title: "Salihoğulları Excavation Demo",
      href: "https://salihogullarihafriyat.com",
      category: "Corporate demo",
      description: "A live demo experience for excavation and machinery services.",
      coverImage: "/projects/sallihogullari-hafriyat-cover.png",
      color: "#f59e0b",
    },
  ],
} satisfies Record<Locale, Array<{ title: string; href: string; category: string; description: string; color: string; coverImage?: string }>>

export const logoWorksByLocale = {
  tr: [
    {
      title: "Tobilnet",
      category: "Logo tasarımı",
      description: "T ve B harflerini tek çizgide birleştiren, maviden turkuaza geçişli monogram.",
      initials: "TB",
      logoImage: "/projects/optimized/tobilnet-logo.webp",
      color: "#3076b7",
    },
    {
      title: "Z Grup",
      category: "Logo tasarımı",
      description: "Siyah geometrik Z formunu kırmızı bir çizgiyle birleştiren marka işareti.",
      initials: "ZG",
      logoImage: "/projects/z-grup-logo.svg",
      color: "#a00b00",
    },
    {
      title: "Salihoğulları Hafriyat",
      category: "Hafriyat marka işareti",
      description: "İş makinesi sembolüyle S harfini birleştiren, sarı ve turuncu tonlarında hafriyat logosu.",
      initials: "SH",
      logoImage: "/projects/salihogullari-hafriyat-logo.svg",
      color: "#0066ff",
    },
    {
      title: "Adakan Hafriyat",
      category: "İnşaat ve hafriyat firması logosu",
      description: "Kırmızı ve siyah renklerle oluşturulmuş geometrik sembol ve Adakan yazı karakteri.",
      initials: "AH",
      logoImage: "/projects/adakan-hafriyat-logo.svg",
      color: "#14b8a6",
    },
    {
      title: "Adakan Software",
      category: "Yazılım şirketi logosu",
      description: "A harfini dijital bağlantı detaylarıyla birleştiren Adakan Software marka işareti.",
      initials: "AS",
      logoImage: "/adakan-logo-v4.png",
      color: "#f59e0b",
    },
  ],
  en: [
    {
      title: "Tobilnet",
      category: "Logo design",
      description: "A continuous stroke joins the letters T and B in a blue-to-turquoise gradient.",
      initials: "TB",
      logoImage: "/projects/optimized/tobilnet-logo.webp",
      color: "#3076b7",
    },
    {
      title: "Z Grup",
      category: "Logo design",
      description: "A geometric black Z paired with a sweeping red accent.",
      initials: "ZG",
      logoImage: "/projects/z-grup-logo.svg",
      color: "#a00b00",
    },
    {
      title: "Salihoğulları Hafriyat",
      category: "Excavation brand mark",
      description: "An excavation logo combining an excavator symbol with the letter S in yellow and orange.",
      initials: "SH",
      logoImage: "/projects/salihogullari-hafriyat-logo.svg",
      color: "#0066ff",
    },
    {
      title: "Adakan Hafriyat",
      category: "Construction logo design",
      description: "A geometric red-and-black symbol paired with the Adakan wordmark.",
      initials: "AH",
      logoImage: "/projects/adakan-hafriyat-logo.svg",
      color: "#14b8a6",
    },
    {
      title: "Adakan Software",
      category: "Software company logo",
      description: "The Adakan Software brand mark combines the letter A with digital connection details.",
      initials: "AS",
      logoImage: "/adakan-logo-v4.png",
      color: "#f59e0b",
    },
  ],
} satisfies Record<
  Locale,
  Array<{ title: string; category: string; description: string; initials: string; logoImage?: string; color: string }>
>

function localizeHref(href: string, locale: Locale) {
  return href.startsWith("http://") || href.startsWith("https://") ? href : withLocale(href, locale)
}

export function getServices(locale: Locale) {
  return servicesByLocale[locale].map((service) => ({
    ...service,
    href: localizeHref(service.href, locale),
  }))
}

export function getProjects(locale: Locale) {
  return projectsByLocale[locale].map((project) => ({
    ...project,
    href: localizeHref(project.href, locale),
  }))
}

export function getDemoExamples(locale: Locale) {
  return demoExamplesByLocale[locale].map((demo) => ({
    ...demo,
    href: localizeHref(demo.href, locale),
  }))
}

export function getLogoWorks(locale: Locale) {
  return logoWorksByLocale[locale]
}

export const services = getServices("tr")
export const projects = getProjects("tr")
