import { pricingRates, startingAmount } from "./pricing-rates.ts"
import { getQuoteOption } from "./quote-options.ts"
import { whatsAppPhoneNumber } from "./contact-links.ts"

type PublicRouteLike = {
  path: string
  metadataKey: string
}

type StructuredDataLocale = "tr" | "en"

type PageContent = {
  title: string
  description: string
}

type FaqItem = { question: string; answer: string }

export type StructuredDataItem = {
  type: "BlogPosting" | "CreativeWork" | "ImageObject" | "SoftwareApplication" | "WebSite"
  name: string
  description: string
  url?: string
  image?: string
}

export function serviceCity(city: "istanbul" | "van", locale: StructuredDataLocale) {
  return {
    "@type": "City" as const,
    name: city === "van" ? "Van" : locale === "tr" ? "İstanbul" : "Istanbul",
    containedInPlace: { "@type": "Country", name: "Türkiye", identifier: "TR" },
  }
}

export function createOrganizationSchema({
  locale,
  name,
  url,
  email,
  logo,
  sameAs,
}: {
  locale: StructuredDataLocale
  name: string
  url: string
  email: string
  logo: string
  sameAs: string[]
}) {
  const digits = whatsAppPhoneNumber.replace(/\D/g, "")
  const telephone = digits ? `+${digits}` : undefined
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${url}/#organization`,
    name,
    alternateName: ["Adakan", "Adakan Yazılım"],
    url,
    email,
    telephone,
    logo,
    image: `${url}/og`,
    description: locale === "tr"
      ? "İşletmeler için özel yazılım, web uygulaması, kurumsal web sitesi, Next.js, UI/UX ve logo tasarımı hizmetleri sunan İstanbul merkezli yazılım şirketi."
      : "An Istanbul software company delivering custom software, web applications, corporate websites, Next.js, UI/UX and logo design services.",
    address: {
      "@type": "PostalAddress",
      addressLocality: locale === "tr" ? "İstanbul" : "Istanbul",
      addressCountry: "TR",
    },
    areaServed: ["TR", "GB", "US", "DE", serviceCity("istanbul", locale), serviceCity("van", locale)],
    contactPoint: {
      "@type": "ContactPoint",
      email,
      telephone,
      url: `${url}${locale === "en" ? "/en" : ""}/contact`,
      contactType: "customer service",
      availableLanguage: ["Turkish", "English"],
    },
    knowsAbout: [
      "Custom Software Development",
      "Web Application Development",
      "Corporate Web Design",
      "Next.js Development",
      "Frontend Development",
      "UI/UX Design",
      "Logo Design",
    ],
    sameAs,
  }
}

export function createWebsiteSchema({ name, url }: { name: string; url: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${url}/#website`,
    url,
    name,
    alternateName: "Adakan",
    publisher: { "@id": `${url}/#organization` },
    inLanguage: ["tr-TR", "en-US"],
  }
}

export function createArticleSchema({
  locale,
  url,
  headline,
  description,
  publishedAt,
  modifiedAt,
  image,
  citations = [],
}: {
  locale: StructuredDataLocale
  url: string
  headline: string
  description: string
  publishedAt: string
  modifiedAt: string
  image: string
  citations?: string[]
}) {
  const origin = new URL(url).origin

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    url,
    headline,
    description,
    image,
    ...(citations.length ? { citation: citations } : {}),
    datePublished: publishedAt,
    dateModified: modifiedAt,
    inLanguage: locale === "tr" ? "tr-TR" : "en-US",
    mainEntityOfPage: { "@id": `${url}#webpage` },
    isPartOf: { "@id": `${origin}/#website` },
    author: { "@id": `${origin}/#organization` },
    publisher: { "@id": `${origin}/#organization` },
  }
}

export function createWebPageSchema({
  route: _route,
  locale,
  url,
  content,
  mainEntityId,
}: {
  route: PublicRouteLike
  locale: StructuredDataLocale
  url: string
  content: PageContent
  mainEntityId?: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: content.title,
    description: content.description,
    inLanguage: locale === "tr" ? "tr-TR" : "en-US",
    isPartOf: { "@id": `${new URL(url).origin}/#website` },
    about: { "@id": `${new URL(url).origin}/#organization` },
    ...(mainEntityId ? { mainEntity: { "@id": mainEntityId } } : {}),
  }
}

export function createCreativeWorkSchema({ locale, url, name, description, image, liveUrl }: { locale: StructuredDataLocale; url: string; name: string; description: string; image: string; liveUrl: string }) {
  const origin = new URL(url).origin
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#project`,
    url,
    name,
    description,
    image,
    sameAs: liveUrl,
    inLanguage: locale === "tr" ? "tr-TR" : "en-US",
    creator: { "@id": `${origin}/#organization` },
    mainEntityOfPage: { "@id": `${url}#webpage` },
  }
}

export function createServiceSchema({ locale, url, name, description, serviceTypes: providedServiceTypes, areaServed }: { locale: StructuredDataLocale; url: string; name?: string; description?: string; serviceTypes?: string[]; areaServed?: Array<string | { "@type": "City"; name: string }> }) {
  const serviceTypes = providedServiceTypes ?? (locale === "tr"
    ? ["Özel Yazılım Geliştirme", "Web Tasarımı ve Geliştirme", "Next.js Frontend Geliştirme", "UI/UX Tasarımı", "Logo Tasarımı"]
    : ["Custom Software Development", "Web Design and Development", "Next.js Frontend Development", "UI/UX Design", "Logo Design"])

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: name ?? (locale === "tr" ? "Yazılım Geliştirme, Web Tasarımı ve Dijital Ürün Hizmetleri" : "Software Development, Web Design and Digital Product Services"),
    description: description ?? (locale === "tr"
      ? "İşletmeler için özel yazılım, kurumsal web sitesi, Next.js frontend, UI/UX ve logo tasarımı hizmetleri."
      : "Custom software, corporate websites, Next.js frontend, UI/UX and logo design services for businesses."),
    serviceType: serviceTypes,
    provider: { "@id": `${new URL(url).origin}/#organization` },
    areaServed: areaServed ?? ["TR", "GB", "US", "DE"],
    url,
    inLanguage: locale === "tr" ? "tr-TR" : "en-US",
  }
}

export function createPackageSchema(locale: StructuredDataLocale, url: string, category: "web" | "logo", content: PageContent) {
  const serviceType = category === "web"
    ? (locale === "tr" ? "Web tasarımı" : "Web design")
    : (locale === "tr" ? "Logo tasarımı" : "Logo design")
  const service = createServiceSchema({ locale, url, name: content.title, description: content.description, serviceTypes: [serviceType] })
  return {
    ...service,
    offers: pricingRates[category].map((amount, index) => {
      const id = category + "-" + index
      const option = getQuoteOption(id, locale)
      if (!option) throw new Error("Missing pricing option " + id)
      return {
        "@type": "Offer",
        "@id": url + "#" + id,
        name: option.label,
        url,
        seller: service.provider,
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: startingAmount(amount, locale),
          priceCurrency: locale === "tr" ? "TRY" : "USD",
        },
      }
    }),
  }
}

export function createBreadcrumbSchema({
  locale,
  url,
  pageName,
  parents = [],
}: {
  locale: StructuredDataLocale
  url: string
  pageName: string
  parents?: Array<{ name: string; url: string }>
}) {
  const origin = new URL(url).origin
  const homeUrl = locale === "tr" ? `${origin}/` : `${origin}/en`

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: locale === "tr" ? "Ana Sayfa" : "Home",
        item: homeUrl,
      },
      ...parents.map((parent, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: parent.name,
        item: parent.url,
      })),
      {
        "@type": "ListItem",
        position: parents.length + 2,
        name: pageName,
        item: url,
      },
    ],
  }
}

export function createFaqSchema({ url, faqs }: { url: string; faqs: FaqItem[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }
}

export function createItemListSchema({
  url,
  name,
  items,
}: {
  url: string
  name: string
  items: StructuredDataItem[]
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${url}#item-list`,
    url,
    name,
    numberOfItems: items.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": item.type,
        ...(item.type === "CreativeWork" && item.url?.startsWith(new URL(url).origin + "/") && /^\/(en\/)?projects\/[^/]+$/.test(new URL(item.url).pathname) ? { "@id": item.url + "#project" } : {}),
        name: item.name,
        description: item.description,
        ...(item.url ? { url: item.url } : {}),
        ...(item.image ? { image: item.image } : {}),
      },
    })),
  }
}
