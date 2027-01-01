import { getBlogPosts, type BlogPostKey } from "./blog-posts.ts"
import type { Locale } from "./i18n.ts"

type EditorialSource = { name: string; href: string }

const relatedKeys: Record<BlogPostKey, BlogPostKey[]> = {
  "dental-guide": ["corporate-website-cost", "business-automation-guide"],
  "erp-guide": ["crm-guide", "business-automation-guide"],
  "crm-guide": ["erp-guide", "custom-software-guide"],
  "search-visibility-guide": ["nextjs-seo-performance", "corporate-website-cost"],
  "jewelry-guide": ["corporate-website-cost", "website-vs-web-app"],
  "excavation-guide": ["corporate-website-cost", "business-automation-guide"],
  "restaurant-guide": ["custom-software-guide", "business-automation-guide"],
  "logo-design-guide": ["corporate-website-cost", "website-vs-web-app"],
  "custom-software-guide": ["website-vs-web-app", "business-automation-guide", "crm-guide", "erp-guide"],
  "corporate-website-cost": ["logo-design-guide", "website-vs-web-app", "nextjs-seo-performance"],
  "nextjs-seo-performance": ["corporate-website-cost", "custom-software-guide", "search-visibility-guide"],
  "website-vs-web-app": ["custom-software-guide", "business-automation-guide"],
  "business-automation-guide": ["custom-software-guide", "website-vs-web-app", "dental-guide"],
}

const sourceUrls = {
  aiSearch: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
  schema: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies",
  helpfulContent: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
  crawlableLinks: "https://developers.google.com/search/docs/crawling-indexing/links-crawlable",
  javascriptSeo: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics",
  nextMetadata: "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
  owaspAsvs: "https://owasp.org/projects/asvs",
  mdnPwa: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps",
} as const

const sectorSources = {
  "dental-guide": {
    tr: [{ name: "Diş kliniği demosu", href: "https://dental-demo-by-adakansoftware.vercel.app/" }, { name: "Web paketleri", href: "https://adakansoftware.com/pricing/web" }],
    en: [{ name: "Dental clinic demo", href: "https://dental-demo-by-adakansoftware.vercel.app/" }, { name: "Website packages", href: "https://adakansoftware.com/en/pricing/web" }],
  },
  "erp-guide": {
    tr: [{ name: "Hevrenix ürün sayfası", href: "https://adakansoftware.com/hevrenix" }, { name: "Yazılım kapsamı", href: "https://adakansoftware.com/pricing/yazilim" }],
    en: [{ name: "Hevrenix product page", href: "https://adakansoftware.com/en/hevrenix" }, { name: "Software scope", href: "https://adakansoftware.com/en/pricing/yazilim" }],
  },
  "crm-guide": {
    tr: [{ name: "Teklif takibi", href: "https://adakansoftware.com/istanbul-yazilim-sirketi" }, { name: "CRM fiyatlandırması", href: "https://adakansoftware.com/pricing/yazilim" }],
    en: [{ name: "Quote tracking", href: "https://adakansoftware.com/en/istanbul-software-company" }, { name: "CRM pricing", href: "https://adakansoftware.com/en/pricing/yazilim" }],
  },
  "jewelry-guide": {
    tr: [{ name: "İnci Kuyumculuk mağazası", href: "https://incikuyumculukvan.com/" }, { name: "İnci Kuyumculuk proje incelemesi", href: "https://adakansoftware.com/projects/inci-kuyumculuk" }],
    en: [{ name: "İnci Kuyumculuk storefront", href: "https://incikuyumculukvan.com/" }, { name: "Jewellery catalogue case study", href: "https://adakansoftware.com/en/projects/inci-jewellery" }],
  },
  "excavation-guide": {
    tr: [{ name: "Z Grup İnşaat hizmetleri", href: "https://zgrupinsaat.com/" }, { name: "Salihoğulları Hafriyat filosu", href: "https://salihogullarihafriyat.com/fleet" }],
    en: [{ name: "Z Grup İnşaat services", href: "https://zgrupinsaat.com/" }, { name: "Salihoğulları equipment fleet", href: "https://salihogullarihafriyat.com/fleet" }],
  },
  "restaurant-guide": {
    tr: [{ name: "TableFlow pilot arayüzü", href: "https://tableflow-pos-ui.vercel.app/" }, { name: "Yazılım proje kapsamları", href: "https://adakansoftware.com/pricing/yazilim" }],
    en: [{ name: "TableFlow pilot interface", href: "https://tableflow-pos-ui.vercel.app/" }, { name: "Software project scope", href: "https://adakansoftware.com/en/pricing/yazilim" }],
  },
}

const sources: Record<BlogPostKey, Record<Locale, EditorialSource[]>> = {
  "search-visibility-guide": {
    tr: [{ name: "Google Arama’da üretken yapay zekâ", href: sourceUrls.aiSearch }, { name: "Google yapılandırılmış veri kuralları", href: sourceUrls.schema }],
    en: [{ name: "Google Search guidance on generative AI", href: sourceUrls.aiSearch }, { name: "Google structured data guidelines", href: sourceUrls.schema }],
  },
  ...sectorSources,
  "logo-design-guide": {
    tr: [{ name: "MDN: SVG vektörel grafik biçimi", href: "https://developer.mozilla.org/en-US/docs/Web/SVG" }, { name: "MDN: Görsel dosya türleri", href: "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types" }],
    en: [{ name: "MDN: SVG vector graphics", href: "https://developer.mozilla.org/en-US/docs/Web/SVG" }, { name: "MDN: Image file types", href: "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types" }],
  },
  "custom-software-guide": {
    tr: [{ name: "OWASP Uygulama Güvenliği Doğrulama Standardı", href: sourceUrls.owaspAsvs }, { name: "MDN: Progressive web uygulamaları", href: sourceUrls.mdnPwa }],
    en: [{ name: "OWASP Application Security Verification Standard", href: sourceUrls.owaspAsvs }, { name: "MDN: Progressive web apps", href: sourceUrls.mdnPwa }],
  },
  "corporate-website-cost": {
    tr: [{ name: "Google: Faydalı ve güvenilir içerik oluşturma", href: sourceUrls.helpfulContent }, { name: "Google: Taranabilir bağlantı uygulamaları", href: sourceUrls.crawlableLinks }],
    en: [{ name: "Google: Creating helpful, reliable content", href: sourceUrls.helpfulContent }, { name: "Google: Crawlable link best practices", href: sourceUrls.crawlableLinks }],
  },
  "nextjs-seo-performance": {
    tr: [{ name: "Next.js: generateMetadata dokümantasyonu", href: sourceUrls.nextMetadata }, { name: "Google: JavaScript SEO temelleri", href: sourceUrls.javascriptSeo }],
    en: [{ name: "Next.js: generateMetadata documentation", href: sourceUrls.nextMetadata }, { name: "Google: JavaScript SEO basics", href: sourceUrls.javascriptSeo }],
  },
  "website-vs-web-app": {
    tr: [{ name: "MDN: Progressive web uygulamaları", href: sourceUrls.mdnPwa }, { name: "OWASP Uygulama Güvenliği Doğrulama Standardı", href: sourceUrls.owaspAsvs }],
    en: [{ name: "MDN: Progressive web apps", href: sourceUrls.mdnPwa }, { name: "OWASP Application Security Verification Standard", href: sourceUrls.owaspAsvs }],
  },
  "business-automation-guide": {
    tr: [{ name: "Google: Faydalı ve güvenilir içerik oluşturma", href: sourceUrls.helpfulContent }, { name: "MDN: Progressive web uygulamaları", href: sourceUrls.mdnPwa }],
    en: [{ name: "Google: Creating helpful, reliable content", href: sourceUrls.helpfulContent }, { name: "MDN: Progressive web apps", href: sourceUrls.mdnPwa }],
  },
}

export function getBlogEditorial(key: BlogPostKey, locale: Locale) {
  return {
    author: { name: "Adakan Software", href: locale === "tr" ? "/about" : "/en/about" },
    method: key in sectorSources
      ? (locale === "tr"
        ? "Adakan Software olarak geliştirdiğimiz projelerden yola çıktık. Örnek senaryoları, ihtiyaçlarınızı belirlemeniz ve teslim öncesi kendi sürecinizi denemeniz için hazırladık."
        : "We drew on projects developed by Adakan Software. The scenarios are examples you can use to define requirements and test your own workflow before handover.")
      : locale === "tr"
      ? "Bu rehber, Adakan Software’in yazılım ve web proje teslim yaklaşımı temel alınarak; birincil teknik dokümantasyon kontrol edilip karar noktaları uygulamaya dönük biçimde sadeleştirilerek hazırlanmıştır. İçerik reklam yerleşimi veya sponsor yönlendirmesi içermez."
      : "This guide is based on Adakan Software’s software and web delivery approach. Primary technical documentation was checked and the main decision points were translated into practical guidance. The content contains no paid placement or sponsored recommendation.",
    sources: sources[key][locale],
  }
}

export function getRelatedBlogPosts(key: BlogPostKey, locale: Locale) {
  const related = new Set(relatedKeys[key])
  return getBlogPosts(locale).filter(post => related.has(post.key))
}
