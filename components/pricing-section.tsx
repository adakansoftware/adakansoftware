import { ContextualCopy } from "@/components/contextual-copy"
import { pricingRates, startingPrice } from "@/lib/pricing-rates"
import { pricingTerms } from "@/lib/pricing-terms"
import { quoteHref } from "@/lib/quote-options"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { withLocale, type Locale } from "@/lib/i18n"
import { logoDesignGuide } from "@/lib/logo-design-guide"

type PricingItem = { name: string; price: string; note: string; features: string[]; featured?: boolean; href?: string; priceNote: string }
type PricingFAQ = { question: string; answer: string }
type PricingGroup = { id: "logo" | "web" | "yazilim"; title: string; description: string; cta: string; faqTitle: string; faqs: PricingFAQ[]; items: PricingItem[] }
type PricingCopy = { eyebrow: string; title: string; gradient: string; description: string; cta: string; faqTitle: string; faqs: PricingFAQ[]; items: PricingItem[]; groups: PricingGroup[] }

export const pricing: Record<Locale, PricingCopy> = {
  tr: {
    eyebrow: "Net kapsam, net yatırım",
    title: "Kapsamı belli.",
    gradient: "Başlangıcı net.",
    description: "Logo tasarımı, tek seferlik web sitesi projeleri ve kurulum + aylık bakım modeliyle yazılım ürünleri. Her hizmetin kapsamını ayrı inceleyin.",
    cta: "Paketleri incele",
    faqTitle: "Sık sorulan sorular",
    faqs: [
      { question: "Logo paketlerinde ne teslim edilir?", answer: "Yalnızca logo tasarlanır. Konsept, revizyon ve dosya kapsamı seçilen pakete göre değişir; kurumsal kimlik çalışması dahil değildir." },
      { question: "Web sitesi ödemesi ve desteği nasıl işler?", answer: "Ödeme %40 başlangıçta, %30 tasarım onayında, %30 yayında yapılır. İlk ay hata düzeltme dahildir; yeni özellikler ve isteğe bağlı aylık bakım ayrıca değerlendirilir." },
      { question: "Yazılım ürünleri nasıl fiyatlanır?", answer: "CRM, Hevrenix ve TableFlow için kurulum bedeli ve aylık bakım ayrı teklif edilir. Hevrenix ile stok, satış ve tahsilatları takip edebilirsiniz. TableFlow adisyon ve sipariş arayüzü pilot aşamasındadır." },
    ],
    items: [
      { name: "Logo tasarımı", price: startingPrice(pricingRates.logo[0], "tr"), note: "Sadece logo", priceNote: "başlayan fiyatlarla", features: ["Temel, Standart ve Premium paketler", "Konsept ve revizyon kapsamı belli", "SVG + PNG teslimi"], href: "/pricing/logo" },
      { name: "Web siteleri", price: startingPrice(pricingRates.web[0], "tr"), note: "Tek seferlik proje", priceNote: "başlayan fiyatlarla", features: ["Başlangıç, Profesyonel, Premium", "Her pakette SEO; seviyeye göre kapsam", "2 revizyon turu ve ilk ay hata düzeltme"], featured: true, href: "/pricing/web" },
      { name: "Yazılım ürünleri", price: "Teklif alın", note: "Kurulum + aylık bakım", priceNote: "kapsama göre teklif", features: ["CRM", "Hevrenix — işletme otomasyonu", "TableFlow — adisyon ve sipariş arayüzü (pilot)"], href: "/pricing/yazilim" },
    ],
    groups: [
      {
        id: "logo", title: "Logo tasarımı", cta: "Logo için teklif alın", faqTitle: "Logo tasarımı hakkında",
        description: "Yalnızca logo tasarımı. Kartvizit, antetli kağıt, sosyal medya şablonu, renk/tipografi sistemi ve marka rehberi dahil değildir.",
        items: [
          { name: "Temel", price: startingPrice(pricingRates.logo[0], "tr"), note: "", priceNote: "başlayan fiyatlarla", features: ["Seçilen 1 nihai logo", "1 konsept", "2 revizyon turu", "Açık/koyu versiyon", "SVG + PNG"] },
          { name: "Standart", price: startingPrice(pricingRates.logo[1], "tr"), note: "", priceNote: "başlayan fiyatlarla", features: ["Seçilen 1 nihai logo", "2 konsept", "2 revizyon turu", "Açık/koyu versiyon ve yatay varyasyon", "SVG + PNG"] },
          { name: "Premium", price: startingPrice(pricingRates.logo[2], "tr"), note: "", priceNote: "başlayan fiyatlarla", features: ["Seçilen 1 nihai logo", "3 konsept", "3 revizyon turu", "Açık/koyu sürüm; yatay/dikey/ikon varyasyonları", "SVG + PNG ve kaynak dosya"] },
        ],
        faqs: [
          { question: "Kaç revizyon yapılır?", answer: "Temel ve Standart paketlerde 2, Premium pakette 3 revizyon turu vardır. Her pakette seçilen tek logo tamamlanır. Geri bildirimler her turda birlikte değerlendirilir; ek turlar ayrıca teklif edilir." },
          { question: "Paketler neleri kapsamaz?", answer: "Kartvizit, antetli kağıt, sosyal medya şablonu, renk/tipografi sistemi ve marka rehberi kapsam dışıdır. Teslim, seçilen paketin logo dosyaları ve varyasyonlarıyla sınırlıdır." },
        ],
      },
      {
        id: "web", title: "Web siteleri", cta: "Web sitesi için teklif alın", faqTitle: "Web sitesi paketleri hakkında",
        description: "Tek seferlik proje bedeli. Tüm paketlerde mobil uyum, teknik SEO, 2 toplu revizyon turu ve yayından sonra 30 gün kapsam içi hata düzeltme bulunur. Sayfa sayısı, panel ve dil kapsamı aşağıda sınırlıdır. İçerik, çeviri, fotoğraf, alan adı ve barındırma ayrıca sağlanır.",
        items: [
          { name: "Başlangıç", price: startingPrice(pricingRates.web[0], "tr"), note: "", priceNote: "başlayan fiyatlarla", features: ["En fazla 5 sayfa, tek dil", "1 iletişim formu ve WhatsApp bağlantısı", "Mobil uyumlu tasarım", "İlk içerik yerleşimi; yönetim paneli yok", "Arama motorları için sayfa ve site ayarları", "İşletme bilgilerinin arama motorlarına tanıtılması"] },
          { name: "Profesyonel", price: startingPrice(pricingRates.web[1], "tr"), note: "", priceNote: "başlayan fiyatlarla", features: ["En fazla 10 sayfa, tek dil", "İletişim ve teklif talebi: toplam 2 form", "Sayfa metni, görsel ve blog yazısı yönetimi", "Blog liste ve detay şablonu; ilk 3 yazının girişi", "Başlangıç SEO kapsamı + anahtar kelime eşlemesi ve iç bağlantılar", "1 çevrim içi panel kullanım oturumu"], featured: true },
          { name: "Premium", price: startingPrice(pricingRates.web[2], "tr"), note: "", priceNote: "başlayan fiyatlarla", features: ["Profesyonel kapsamı; en fazla 10 sayfanın TR/EN sürümü", "İki dilde içerik ve blog yönetimi", "1 ek talep akışı: form, kayıt listesi ve durum güncelleme", "İlk 3 blog yazısının iki dilde girişi", "Türkçe ve İngilizce arama görünürlüğü ayarları", "Takvim, ödeme ve dış sistem entegrasyonu hariç"] },
        ],
        faqs: [
          { question: "Paketler neye göre ayrılıyor?", answer: "Başlangıç temel tanıtım ve iletişim ihtiyaçlarına, Profesyonel içerik yönetimi ve teklif toplamaya, Premium çift dil ve ek form akışına yöneliktir. Bunlar farklı site türleri değil, bütçe ve kapsam seviyeleridir. Premium akışının kapsamı teklif öncesinde netleştirilir; CRM, ERP ve ürün geliştirme ayrı teklif edilir." },
          { question: "SEO paketlere göre nasıl değişiyor?", answer: "Tüm paketlerde başlıklar, meta açıklamalar, sitemap, robots.txt, canonical, uygun yapılandırılmış veri ve yayın öncesi taranabilirlik kontrolü bulunur. Profesyonel pakette anahtar kelime eşlemesi ve iç bağlantı planı; Premium pakette iki dilin SEO eşlemesi ve hreflang eklenir. Sıralama garantisi verilmez; sürekli içerik üretimi ve aylık SEO çalışması dahil değildir." },
          { question: "Ödeme planı ve revizyon sınırı nedir?", answer: "Ödeme %40 başlangıç, %30 tasarım onayı, %30 yayın şeklindedir. Her web sitesi paketinde 2 revizyon turu bulunur." },
          { question: "İlk ay destek neleri kapsar?", answer: "Yayın sonrası ilk ay kapsam içi hata düzeltme dahildir; yeni özellik geliştirme dahil değildir. Aylık bakım isteğe bağlıdır." },
          { question: "İçerik ve işletim giderleri kime ait?", answer: "İçerik, fotoğraf, alan adı ve hosting müşteriye aittir. Bu kalemler web sitesi proje bedeline dahil değildir." },
        ],
      },
      {
        id: "yazilim", title: "Yazılım ürünleri", cta: "Teklif alın", faqTitle: "Yazılım ürünleri hakkında",
        description: "Özel yazılım ve CRM, ihtiyaç analizi sonrası kapsam ve aşamalara göre teklif edilir. Ekranlar, roller, veri aktarımı ve entegrasyonlar yazılı kapsamda belirlenir. Barındırma, yedekleme ve bakım bedelleri geliştirmeden ayrı gösterilir. Hevrenix ile stok, satış ve tahsilatları takip edebilirsiniz. TableFlow pilot aşamasındadır.",
        items: [
          { name: "CRM", price: "Teklif alın", note: "Kurulum + aylık bakım", priceNote: "kapsama göre teklif", features: ["Veri aktarımı", "Kullanıcı/rol tanımı ve eğitim", "Aylık barındırma ve yedekleme", "Hata düzeltme"] },
          { name: "Hevrenix", price: "Teklif alın", note: "İşletme otomasyonu", priceNote: "kurulum + aylık bakım", features: ["Barkodlu stok takibi", "Hızlı ve toptan satış", "Fatura ve cari hesaplar", "Kasa ve banka hareketleri"], href: "/hevrenix" },
          { name: "TableFlow", price: "Teklif alın", note: "Adisyon ve sipariş arayüzü (pilot)", priceNote: "kurulum + aylık bakım", features: ["Adisyon ve sipariş arayüzü (pilot)", "Veri aktarımı ve kullanıcı/rol tanımı", "Eğitim", "Aylık barındırma, yedekleme ve hata düzeltme"] },
        ],
        faqs: [
          { question: "Kurulum ve aylık bakım nasıl ayrılır?", answer: "Kurulum tek seferliktir: veri aktarımı, kullanıcı/rol tanımı ve eğitim. Aylık bakım barındırma, yedekleme ve hata düzeltmeyi kapsar. İki bedel teklifte ayrı gösterilir." },
          { question: "Yeni özellikler aylık bakıma dahil mi?", answer: "Yeni özellik ve ek entegrasyonlar bakım kapsamına dahil değildir; ayrı kapsam ve teklif gerektirir." },
          { question: "Ürünlerin demo durumu nedir?", answer: "TableFlow adisyon ve sipariş arayüzü pilot aşamasındadır. Hevrenix için ürün sayfasından ön görüşme talep edebilirsiniz. CRM için kapsam görüşmesiyle ilerlenir." },
        ],
      },
    ],
  },
  en: {
    eyebrow: "Clear scope, clear investment", title: "Clear scope.", gradient: "A clear starting point.",
    description: "Explore logo design, one-off website projects and software products with setup and monthly maintenance separately.",
    cta: "View packages", faqTitle: "Frequently asked questions",
    faqs: [
      { question: "What do logo packages deliver?", answer: "Logo design only. Concepts, revision rounds and files depend on the selected package; a corporate identity service is not included." },
      { question: "How do website payments and support work?", answer: "40% at the start, 30% at design approval and 30% at launch. First-month bug fixes are included; new features and optional monthly maintenance are separate." },
      { question: "How are software products priced?", answer: "CRM, Hevrenix and TableFlow have separate setup and monthly maintenance quotes. Hevrenix tracks inventory, sales and payments. TableFlow is a bill and order interface pilot." },
    ],
    items: [
      { name: "Logo design", price: startingPrice(pricingRates.logo[0], "en"), note: "Logo only", priceNote: "starting price", features: ["Basic, Standard and Premium packages", "Defined concepts and revision rounds", "SVG + PNG delivery"], href: "/pricing/logo" },
      { name: "Websites", price: startingPrice(pricingRates.web[0], "en"), note: "One-off project", priceNote: "starting price", features: ["Starter, Professional, Premium", "SEO in every tier, with different scope", "2 revision rounds and first-month bug fixes"], featured: true, href: "/pricing/web" },
      { name: "Software products", price: "Request a quote", note: "Setup + monthly maintenance", priceNote: "quoted by scope", features: ["CRM", "Hevrenix — business automation", "TableFlow — bill and order interface (pilot)"], href: "/pricing/yazilim" },
    ],
    groups: [
      {
        id: "logo", title: "Logo design", cta: "Request a logo quote", faqTitle: "About logo packages",
        description: "Logo design only. Business cards, letterheads, social media templates, a color/typography system and a brand guide are not included.",
        items: [
          { name: "Basic", price: startingPrice(pricingRates.logo[0], "en"), note: "", priceNote: "starting price", features: ["1 selected final logo", "1 concept", "2 revision rounds", "Light/dark versions", "SVG + PNG"] },
          { name: "Standard", price: startingPrice(pricingRates.logo[1], "en"), note: "", priceNote: "starting price", features: ["1 selected final logo", "2 concepts", "2 revision rounds", "Light/dark versions and horizontal variation", "SVG + PNG"] },
          { name: "Premium", price: startingPrice(pricingRates.logo[2], "en"), note: "", priceNote: "starting price", features: ["1 selected final logo", "3 concepts", "3 revision rounds", "Light/dark versions; horizontal/vertical/icon variations", "SVG + PNG and source file"] },
        ],
        faqs: [
          { question: "How many revision rounds are included?", answer: "Basic and Standard include 2 rounds; Premium includes 3. One selected logo is finalized in each package. Feedback is consolidated in each round. Extra rounds are quoted separately." },
          { question: "What is excluded?", answer: "Business cards, letterheads, social media templates, a color/typography system and a brand guide are excluded. Delivery is limited to the selected package's logo files and variations." },
        ],
      },
      {
        id: "web", title: "Websites", cta: "Request a website quote", faqTitle: "About website packages",
        description: "One-off project fees. Every package includes responsive design, technical SEO, 2 consolidated revision rounds and 30 days of in-scope bug fixes after launch. Page counts, admin features and languages are limited below. Content, translation, photos, domain and hosting are supplied separately.",
        items: [
          { name: "Starter", price: startingPrice(pricingRates.web[0], "en"), note: "", priceNote: "starting price", features: ["Up to 5 pages, one language", "1 contact form and WhatsApp link", "Responsive design", "Initial content placement; no admin panel", "Page and site settings for search engines", "Business information prepared for search engines"] },
          { name: "Professional", price: startingPrice(pricingRates.web[1], "en"), note: "", priceNote: "starting price", features: ["Up to 10 pages, one language", "Contact and quote requests: 2 forms in total", "Manage page text, images and blog posts", "Blog listing/detail templates; first 3 posts entered", "Starter SEO + keyword mapping and internal links", "1 online admin training session"], featured: true },
          { name: "Premium", price: startingPrice(pricingRates.web[2], "en"), note: "", priceNote: "starting price", features: ["Professional scope; TR/EN versions of up to 10 pages", "Bilingual content and blog management", "1 extra request flow: form, record list and status updates", "First 3 blog posts entered in both languages", "Search visibility settings for Turkish and English", "Calendar, payments and external integrations excluded"] },
        ],
        faqs: [
          { question: "How do the tiers differ?", answer: "Starter covers essential information and contact needs; Professional adds content management and quote collection; Premium adds a second language and an extra form flow. These are budget and scope levels, not different website types. The Premium flow is scoped before the quote; CRM, ERP and product development are quoted separately." },
          { question: "How does SEO differ by tier?", answer: "Every package includes titles, descriptions, sitemap, robots.txt, canonicals, relevant structured data and pre-launch crawlability checks. Professional adds keyword mapping and internal linking; Premium adds bilingual SEO mapping and hreflang. Rankings are not guaranteed. Ongoing content creation and monthly SEO work are excluded." },
          { question: "What are the payment terms and revision limits?", answer: "40% at the start, 30% at design approval and 30% at launch. Every website package includes 2 revision rounds." },
          { question: "What does first-month support cover?", answer: "In-scope bug fixes are included for the first month after launch. New features are excluded. Monthly maintenance is optional." },
          { question: "Who provides content and pays running costs?", answer: "The client provides content and photos and pays for the domain and hosting. These are not included in the website project fee." },
        ],
      },
      {
        id: "yazilim", title: "Software products", cta: "Request a quote", faqTitle: "About software products",
        description: "Custom software and CRM are quoted by scope and milestones after discovery. Screens, roles, data migration and integrations are defined in writing. Hosting, backups and maintenance are priced separately from development. Hevrenix tracks inventory, sales and payments. TableFlow is a pilot.",
        items: [
          { name: "CRM", price: "Request a quote", note: "Setup + monthly maintenance", priceNote: "quoted by scope", features: ["Data migration", "User/role configuration and training", "Monthly hosting and backups", "Bug fixes"] },
          { name: "Hevrenix", price: "Request a quote", note: "Business automation", priceNote: "setup + monthly maintenance", features: ["Barcode inventory", "Retail and wholesale sales", "Invoices and customer accounts", "Cash and bank transactions"], href: "/hevrenix" },
          { name: "TableFlow", price: "Request a quote", note: "Bill and order interface (pilot)", priceNote: "setup + monthly maintenance", features: ["Bill and order interface (pilot)", "Data migration and user/role configuration", "Training", "Monthly hosting, backups and bug fixes"] },
        ],
        faqs: [
          { question: "How are setup and monthly maintenance separated?", answer: "Setup is a one-off fee for data migration, user/role configuration and training. Monthly maintenance covers hosting, backups and bug fixes. The quote lists both fees separately." },
          { question: "Are new features part of monthly maintenance?", answer: "New features and additional integrations are not included in maintenance. They require a separate scope and quote." },
          { question: "Are the product demos ready?", answer: "TableFlow is a bill and order interface pilot. Request a Hevrenix consultation on the product page. CRM starts with a scope discussion." },
        ],
      },
    ],
  },
}

export function PricingSection({ locale, category, asPage = false, compact = false }: { locale: Locale; category?: PricingGroup["id"]; asPage?: boolean; compact?: boolean }) {
  const copy = pricing[locale]
  const Heading = asPage ? "h1" : "h2"
  const sections = category ? copy.groups.filter(group => group.id === category) : [{ ...copy, id: "pricing", title: `${copy.title} ${copy.gradient}` }]

  return <>{sections.map((section, index) => (
    <section key={section.id} id={section.id} className={`studio-section studio-soft${asPage ? " studio-pricing-page" : ""}`}>
      <div className="studio-container">
        <Heading>{section.title}</Heading>
        <p className="studio-section-description"><ContextualCopy source={"software"} locale={locale} text={section.description} />{category && index === 0 && copy.groups.map((group) => <span key={group.id}> · <Link className="studio-link" href={withLocale(`/pricing/${group.id}`, locale)}>{group.title}</Link></span>)}</p>
        <p className="mt-4 text-sm text-muted-foreground">{category === "logo" ? (locale === "tr" ? "Logo bedeli tek seferliktir. Ek tasarım talepleri ayrıca fiyatlanır; vergi durumu ve nihai toplam yazılı teklifte belirtilir." : "Logo design is a one-off fee. Extra design requests are quoted separately; tax treatment and the final total are stated in writing.") : locale === "tr" ? "Proje bedeli tek seferliktir. Alan adı, barındırma ve isteğe bağlı bakım ayrıca fiyatlanır. Vergi durumu ve nihai toplam yazılı teklifte belirtilir." : "Project fees are one-off. Domain, hosting and optional maintenance are priced separately. Tax treatment and the final total are stated in the written quote."}</p>
        <div className="studio-pricing">{section.items.map((item, itemIndex) => (
          <article key={item.name} className={"studio-price-card" + (item.featured ? " studio-price-featured" : "")}>
            <h3>{item.name}</h3>
            <p className="studio-price">{item.price}</p>
            <p className="studio-price-note">{item.priceNote}</p>
            <ul>{item.features.map(feature => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}</ul>
            <Link className="studio-link" href={withLocale(item.href ?? quoteHref(section.id, itemIndex), locale)}>
              {item.href === "/hevrenix"
                ? (locale === "tr" ? "Hevrenix’i inceleyin" : "Explore Hevrenix")
                : category === "yazilim" && itemIndex > 0 ? (locale === "tr" ? "Ön görüşme yapın" : "Discuss availability") : section.cta}
              <ArrowRight size={16} />
            </Link>
          </article>
        ))}</div>
        {!compact && <div className="mt-16 max-w-3xl">
          <h3>{section.faqTitle}</h3>
          <div className="mt-6 space-y-4">{section.faqs.map(faq => <details key={faq.question} className="studio-price-card"><summary className="cursor-pointer font-semibold">{faq.question}</summary><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p></details>)}</div>
          {category === "logo" && <Link className="studio-link mt-6" href={withLocale(`/blog/${logoDesignGuide[locale].slug}`, locale)}>{locale === "tr" ? "Logo seçimi ve teslim rehberini oku" : "Read the logo selection and delivery guide"}<ArrowRight size={16} /></Link>}
          <h3 className="mt-12">{pricingTerms[locale].title}</h3>
          <div className="mt-6 space-y-4">{pricingTerms[locale].items.filter((_, index) => category === "logo" ? index < 2 : category === "yazilim" ? index === 1 || index === 3 : true).map(item => <details key={item.question} className="studio-price-card"><summary className="cursor-pointer font-semibold">{item.question}</summary><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.answer}</p></details>)}</div>
        </div>}
      </div>
    </section>
  ))}</>
}
