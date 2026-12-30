import { pricingRates, startingPrice } from "./pricing-rates.ts"
import type { Locale } from "@/lib/i18n"

export const servicePageSlugs = [
  "software-development",
  "web-development",
  "nextjs-development",
  "web-application-development",
  "business-automation",
  "ui-ux-design",
] as const
export type ServicePageSlug = (typeof servicePageSlugs)[number]

type ServicePageCopy = {
  path: string
  seo: { title: string; description: string }
  keywords: string[]
  title: string
  accent: string
  description: string
  relatedLink: { href: string; label: string }
  exampleLink?: { href: string; label: string }
  overviewTitle: string
  overview: string
  capabilitiesTitle: string
  capabilities: string[]
  deliverablesTitle: string
  deliverables: string[]
  faqTitle: string
  faqs: Array<{ question: string; answer: string }>
}

const pages: Record<ServicePageSlug, Record<Locale, ServicePageCopy>> = {
  "software-development": {
    tr: {
      path: "/services/software-development",
      relatedLink: { href: "/pricing/yazilim", label: "Yazılım ürünlerinde kurulum ve bakım" },
      seo: {
        title: "Özel Yazılım Geliştirme ve API Entegrasyonu",
        description: "İşletmenize özel yazılım yaptırmak için yönetim paneli, veri aktarımı ve mevcut sistemlerinizle API entegrasyonu ihtiyaçlarınızı birlikte planlayalım.",
      },
      keywords: ["özel yazılım geliştirme", "yazılım şirketi", "web uygulaması", "yönetim paneli", "API entegrasyonu", "iş süreçleri otomasyonu"],
      title: "İşinize göre şekillenen",
      accent: "özel yazılım",
      description: "Hazır kalıplara sığmayan iş süreçleri için hızlı, güvenli ve sürdürülebilir web tabanlı yazılım çözümleri geliştiriyoruz.",
      overviewTitle: "Özel yazılım geliştirme nedir?",
      overview: "Özel yazılım, ekibinizin kendi kurallarına göre çalışan bir uygulamadır. Örneğin satış temsilcisi teklif hazırlayabilir, fakat belirli bir indirimin üstünde yönetici onayı gerekebilir. Özel CRM projesinde önce bu kuralı tek bir örnek teklifle deneriz. Çalışma yöntemimiz, müşteri kaydından muhasebeye aktarıma kadar her adımı ekibinizle sınamaya dayanır.",
      capabilitiesTitle: "Geliştirdiğimiz çözümler",
      capabilities: ["Web uygulamaları ve SaaS ürünleri", "Yönetim ve operasyon panelleri", "API ve üçüncü taraf sistem entegrasyonları", "Tekrarlayan iş akışları için otomasyon"],
      deliverablesTitle: "Proje kapsamı",
      deliverables: ["İhtiyaç analizi ve teknik yol haritası", "UI/UX akışları ve çalışan prototip", "Güvenli frontend ve backend geliştirme", "Test, yayın ve bakım desteği"],
      faqTitle: "Özel yazılım hakkında sık sorulanlar",
      faqs: [
        { question: "Hazır program mı, özel yazılım mı seçmeliyim?", answer: "Standart müşteri takibi veya faturalama ihtiyacını mevcut bir ürün karşılıyorsa önce onu değerlendirin. Birbirine bağlı özel onay süreçleri, farklı kullanıcı rolleri ve birden fazla sistemle veri alışverişi gerekiyorsa özel yazılım uygun olabilir. Keşifte mevcut araçları ve eksik kalan iş akışını birlikte karşılaştırırız." },
        { question: "Yazılım teklifi almak için ne hazırlamalıyım?", answer: "Hedef kullanıcıları, aksayan iş akışını, mevcut programları, gerekli entegrasyonları ve örnek raporları paylaşın. Anonim örnek veriler yeterlidir. İlk sürümün kabul ölçütleri, veri aktarımı, hesap ve kaynak kod teslimi ile bakım sorumlulukları teklif aşamasında yazılı netleştirilir." },
        { question: "Özel yazılım geliştirme maliyeti nasıl belirlenir?", answer: "Maliyet; kullanıcı rolleri, ekran ve entegrasyon sayısı, veri yapısı, güvenlik gereksinimleri ve yayın takvimine göre belirlenir. Keşif görüşmesinden sonra kapsamı ve bütçe aralığını yazılı olarak paylaşırız." },
        { question: "Özel yazılım projesi ne kadar sürer?", answer: "Takvim ürünün kapsamına bağlıdır. Önce temel iş akışını çalışan bir sürüme dönüştürür, ardından öncelikli özellikleri planlı teslimlere böleriz." },
        { question: "Yayın sonrası bakım ve geliştirme desteği veriyor musunuz?", answer: "Evet. Hata takibi, güvenlik güncellemeleri, performans iyileştirmeleri ve yeni özellik geliştirme için projeye uygun bakım planı sunarız." },
      ],
    },
    en: {
      path: "/services/software-development",
      relatedLink: { href: "/pricing/yazilim", label: "Software product setup and maintenance" },
      seo: {
        title: "Custom Software Development Company",
        description: "Istanbul software company building custom web applications, admin dashboards, API integrations and workflow automation for growing businesses.",
      },
      keywords: ["custom software development", "software development company", "web application development", "admin dashboard", "API integration", "workflow automation"],
      title: "Custom software",
      accent: "built around your business",
      description: "We build fast, secure and maintainable web software for business processes that do not fit an off-the-shelf product.",
      overviewTitle: "What is custom software development?",
      overview: "Custom software follows the rules your team works with. A sales rep might prepare a quote but need a manager to approve discounts above a threshold. For a custom CRM, we test that rule with a sample quote. Our delivery process defines when to create the customer record, log approval and pass the order to accounting.",
      capabilitiesTitle: "What we build",
      capabilities: ["Web applications and SaaS products", "Admin and operations dashboards", "API and third-party integrations", "Workflow automation"],
      deliverablesTitle: "Project scope",
      deliverables: ["Discovery and technical roadmap", "UI/UX flows and working prototype", "Secure frontend and backend development", "Testing, launch and maintenance support"],
      faqTitle: "Custom software frequently asked questions",
      faqs: [
        { question: "Should I choose existing software or a custom application?", answer: "Start with an existing product when it covers standard customer tracking or invoicing. Custom software may fit workflows with specific approvals, different access roles and data exchange across systems. Discovery compares your current tools with the workflow they cannot support." },
        { question: "What should I prepare for a software proposal?", answer: "Describe users, the workflow that needs fixing, current tools, integrations and sample reports. Anonymised data is enough. Acceptance criteria, migration, account and source code handover, and maintenance responsibilities are agreed in writing during scoping." },
        { question: "How is custom software development priced?", answer: "Pricing depends on user roles, screens, integrations, data structure, security requirements and delivery schedule. We provide a written scope and budget range after discovery." },
        { question: "How long does a custom software project take?", answer: "The schedule depends on scope. We first turn the core workflow into a working release, then organize priority features into planned delivery stages." },
        { question: "Do you provide maintenance after launch?", answer: "Yes. We offer project-specific maintenance for issue monitoring, security updates, performance improvements and continued feature development." },
      ],
    },
  },
  "web-development": {
    tr: {
      path: "/services/web-development",
      relatedLink: { href: "/pricing/web", label: "Web sitesi paketlerini ve fiyatlarını karşılaştırın" },
      exampleLink: { href: "/projects/z-grup-insaat", label: "Z Grup web sitesi projesi" },
      seo: {
        title: "Kurumsal Web Tasarım ve Web Sitesi Geliştirme",
        description: "Kurumsal web sitesi yaptırmak isteyen işletmeler için mobil uyumlu, SEO dostu siteler tasarlıyoruz. İçerik planından yayına kadar süreci inceleyin.",
      },
      keywords: ["kurumsal web tasarım", "web sitesi yaptırma", "web geliştirme", "SEO uyumlu web sitesi", "mobil uyumlu web sitesi", "İstanbul web tasarım"],
      title: "Markanızı anlatan",
      accent: "kurumsal web sitesi",
      description: "İçeriği kolay anlaşılır, her ekranda hızlı ve ziyaretçiyi doğru aksiyona taşıyan kurumsal web deneyimleri tasarlayıp geliştiriyoruz.",
      overviewTitle: "Web tasarım ve geliştirme birlikte",
      overview: "Bir kuyumcunun müşterisi belirli bir yüzüğü sorarken bir şantiye sorumlusu uygun makineyi arıyor. İnci Kuyumculuk için koleksiyonları ürün referanslarıyla eşleştirdik. Salihoğulları Hafriyat için hizmetleri ve makine filosunu ayrı sayfalarda sunduk. Sitenizi planlarken müşterinizin ilk görüşmeden önce hangi bilgiye ihtiyaç duyduğunu belirliyor, teklif formunu buna göre hazırlıyoruz. Yayından sonra görünürlüğü nasıl ölçeceğinizi SEO ve GEO teklif rehberimizde anlattık.",
      capabilitiesTitle: "Web sitesi türleri",
      capabilities: ["Kurumsal web siteleri", "Ürün ve hizmet landing page’leri", "Çok dilli web siteleri", "İçerik yönetimli pazarlama siteleri"],
      deliverablesTitle: "Teslim kapsamı",
      deliverables: ["Sayfa mimarisi ve içerik akışı", "Responsive UI/UX tasarımı", "Performanslı frontend geliştirme", "Pakete göre teknik SEO ve yayına alma"],
      faqTitle: "Kurumsal web sitesi hakkında sık sorulanlar",
      faqs: [
        { question: "Web sitesi yaptırmak ne kadar tutar?", answer: `Başlangıç ${startingPrice(pricingRates.web[0], "tr")}, Profesyonel ${startingPrice(pricingRates.web[1], "tr")}, Premium ${startingPrice(pricingRates.web[2], "tr")} başlayan fiyatlarla sunulur. Sayfa sınırları, panel, dil ve SEO kapsamını paket sayfasında karşılaştırabilirsiniz. Ek entegrasyonlar ayrıca teklif edilir.` },
        { question: "Ödeme ve yayın sonrası destek nasıl işler?", answer: "Ödeme yüzde 40 başlangıçta, yüzde 30 tasarım onayında, yüzde 30 yayında yapılır. İki revizyon turu ve ilk ay hata düzeltme dahildir. Yeni özellikler ve aylık bakım ayrıca değerlendirilir." },
        { question: "Kurumsal web sitesi paketine neler dahil?", answer: "Sayfa mimarisi, responsive arayüz, geliştirme, temel SEO ve yayın desteği dahildir. Sayfa sayısı, yönetim paneli, TR/EN ve SEO kapsamı pakete göre değişir. Metin, fotoğraf, alan adı ve hosting müşteriye aittir; analitik kurulumu ayrıca kapsamlandırılır." },
        { question: "Web sitesi SEO uyumlu hazırlanıyor mu?", answer: "Her pakette SEO vardır. Başlangıçta sayfa başlıkları, açıklamalar, sitemap ve robots; Profesyonelde anahtar kelime eşleştirmesi, başlık hiyerarşisi, iç bağlantılar ve uygun yapılandırılmış veri; Premiumda TR/EN, hreflang, canonical ve taranabilirlik kontrolü bulunur. Aylık SEO ve düzenli içerik üretimi ayrı hizmetlerdir." },
        { question: "Site içeriklerini sonradan kendimiz güncelleyebilir miyiz?", answer: "İhtiyaca göre yönetim paneli veya içerik yönetim sistemi kurabiliriz. Teslimde içerik güncelleme akışını ve yetkileri net biçimde dokümante ederiz." },
      ],
    },
    en: {
      path: "/services/web-development",
      relatedLink: { href: "/pricing/web", label: "Compare website packages and prices" },
      exampleLink: { href: "/projects/z-group-construction", label: "Z Grup website case study" },
      seo: {
        title: "Corporate Web Design and Development",
        description: "We design and develop fast, responsive corporate websites with a strong SEO foundation, clear content and maintainable frontend architecture.",
      },
      keywords: ["corporate web design", "web development company", "SEO friendly website", "responsive website", "business website design", "Istanbul web agency"],
      title: "A corporate website",
      accent: "that explains your value",
      description: "We design and build clear, fast websites that work on every screen and guide visitors toward the right action.",
      overviewTitle: "Web design and development together",
      overview: "A jewellery buyer may want to ask about a particular ring, while a site manager needs to check available equipment. For İnci Kuyumculuk we paired collections with product references. For Salihoğulları Hafriyat we separated services from the equipment fleet. We plan your pages and enquiry form around what your customers need to know before they contact you. Our SEO and GEO proposal guide explains how to check search visibility after launch.",
      capabilitiesTitle: "Website types",
      capabilities: ["Corporate websites", "Product and service landing pages", "Multilingual websites", "Content-managed marketing sites"],
      deliverablesTitle: "What is included",
      deliverables: ["Information architecture and content flow", "Responsive UI/UX design", "Performance-focused frontend development", "Package-specific technical SEO and launch"],
      faqTitle: "Corporate website frequently asked questions",
      faqs: [
        { question: "How much does a website cost?", answer: `Starter ${startingPrice(pricingRates.web[0], "en").toLowerCase()}, Professional ${startingPrice(pricingRates.web[1], "en").toLowerCase()}, Premium ${startingPrice(pricingRates.web[2], "en").toLowerCase()}. Compare page limits, admin features, languages and SEO scope on the pricing page. Additional integrations are quoted separately.` },
        { question: "How do payment and post-launch support work?", answer: "Payment is 40% upfront, 30% on design approval and 30% at launch. Two revision rounds and first-month bug fixes are included. New features and monthly maintenance are scoped separately." },
        { question: "What is included in a corporate website project?", answer: "Packages include page structure, responsive design, development, core SEO and launch support. Page count, admin features, languages and SEO scope vary by tier. Content, photos, domain and hosting belong to the client; analytics setup is scoped separately." },
        { question: "Will the website be SEO-ready?", answer: "Every package includes SEO. Starter covers page titles, descriptions, sitemap and robots. Professional adds keyword mapping, heading structure, internal links and relevant structured data. Premium adds Turkish/English delivery, hreflang, canonical and crawlability checks. Ongoing SEO and content production are separate services." },
        { question: "Can our team update the website content?", answer: "We can add an admin panel or content management system when required. The delivery includes clear documentation for content workflows and access roles." },
      ],
    },
  },
  "nextjs-development": {
    tr: {
      path: "/services/nextjs-development",
      relatedLink: { href: "/blog/nextjs-seo-performans-rehberi", label: "Next.js SEO ve performans rehberi" },
      seo: {
        title: "Next.js Yazılım Hizmeti ve React Geliştirme",
        description: "Next.js ve React ile kurumsal siteler ve web uygulamaları geliştiriyoruz. Frontend geliştirme, teknik SEO ve sayfa hızı optimizasyonu hizmetlerini inceleyin.",
      },
      keywords: ["Next.js geliştirme", "Next.js ajansı", "React geliştirme", "frontend geliştirme", "performans optimizasyonu", "Core Web Vitals"],
      title: "Hızlı ve sürdürülebilir",
      accent: "Next.js geliştirme",
      description: "Tasarımı; performansı, erişilebilirliği ve arama görünürlüğünü koruyan üretim kalitesinde Next.js arayüzlerine dönüştürüyoruz.",
      overviewTitle: "Neden Next.js?",
      overview: "Bir kurumsal sitede hizmet açıklamaları ziyaretçiye ilk HTML yanıtında ulaşabilir. Aynı projedeki müşteri panelinde ise teklif ve sipariş bilgileri giriş yapan kullanıcıya göre değişir. Next.js ile herkese açık sayfaları önceden üretip kişisel verileri oturum kontrolünden sonra sunabiliriz. Mevcut bir siteyi taşırken önce URL listesini çıkarır, eski bağlantıların doğru sayfaya ulaştığını ve içeriklerin JavaScript çalışmadan okunabildiğini test ederiz.",
      capabilitiesTitle: "Teknik yetkinlikler",
      capabilities: ["Next.js App Router ve React", "Sunucu bileşenleri ve API entegrasyonları", "Core Web Vitals ve performans optimizasyonu", "Erişilebilir, responsive arayüz geliştirme"],
      deliverablesTitle: "Geliştirme standardı",
      deliverables: ["Tip güvenli TypeScript kodu", "SEO ve sosyal paylaşım metadatası", "Test ve hata izleme altyapısı", "Cloudflare veya Vercel yayını"],
      faqTitle: "Next.js geliştirme hakkında sık sorulanlar",
      faqs: [
        { question: "Mevcut React projesini Next.js'e taşıyabilir misiniz?", answer: "Evet. Mevcut kodu, veri akışlarını ve bağımlılıkları inceler; geçişi sayfa sayfa planlayarak arama görünürlüğünü ve çalışan özellikleri koruruz." },
        { question: "Next.js’e geçerken mevcut Google sıralamaları nasıl takip edilir?", answer: "Önce Search Console’dan trafik alan adresleri ve sorguları kaydederiz. Değişen adresler için yönlendirmeleri test eder, yayın sonrası aynı sayfaların gösterimlerini ve tıklamalarını karşılaştırırız. Dönemsel değişimleri ayırmak için benzer tarih aralıklarını kullanırız." },
        { question: "Next.js SEO için neden avantajlı?", answer: "Sunucu tarafı üretim, metadata yönetimi, hızlı yönlendirme ve görsel optimizasyonu sayesinde arama motorlarının içeriği daha güvenilir biçimde taramasına yardımcı olur." },
        { question: "Next.js projesini nerede yayınlıyorsunuz?", answer: "Projenin gereksinimine göre Cloudflare veya Vercel üzerinde yayınlarız; alan adı, önbellek, güvenlik başlıkları ve izleme ayarlarını birlikte kurarız." },
      ],
    },
    en: {
      path: "/services/nextjs-development",
      relatedLink: { href: "/blog/nextjs-seo-performance-guide", label: "Next.js SEO and performance guide" },
      seo: {
        title: "Next.js Development and Frontend Services",
        description: "Experienced frontend team building fast, SEO-ready and scalable corporate websites and web applications with Next.js and React.",
      },
      keywords: ["Next.js development", "Next.js agency", "React development", "frontend development", "performance optimization", "Core Web Vitals"],
      title: "Fast, maintainable",
      accent: "Next.js development",
      description: "We turn design into production-ready Next.js interfaces built for performance, accessibility and organic search visibility.",
      overviewTitle: "Why Next.js?",
      overview: "Service descriptions can arrive in the initial HTML while a customer dashboard loads quotes and orders only after the user signs in. Next.js lets us prebuild public pages and check access before serving private records. For migrations, we inventory existing URLs, test redirects and verify that public content is readable without JavaScript.",
      capabilitiesTitle: "Technical capabilities",
      capabilities: ["Next.js App Router and React", "Server components and API integrations", "Core Web Vitals and performance optimization", "Accessible, responsive frontend development"],
      deliverablesTitle: "Development standard",
      deliverables: ["Type-safe TypeScript code", "SEO and social sharing metadata", "Testing and error monitoring foundation", "Cloudflare or Vercel deployment"],
      faqTitle: "Next.js development frequently asked questions",
      faqs: [
        { question: "Can you migrate an existing React project to Next.js?", answer: "Yes. We review the current code, data flows and dependencies, then plan a staged migration that preserves working features and organic search visibility." },
        { question: "How do you monitor search traffic during a Next.js migration?", answer: "We record landing pages and queries from Search Console before launch, test redirects for changed URLs and compare impressions and clicks for those pages after launch. Matching date ranges helps account for seasonal changes." },
        { question: "Why is Next.js useful for SEO?", answer: "Server rendering, metadata management, fast navigation and image optimization help search engines crawl and understand page content more reliably." },
        { question: "Where do you deploy Next.js projects?", answer: "We deploy to Cloudflare or Vercel according to project needs and configure domains, caching, security headers and monitoring as part of launch." },
      ],
    },
  },
  "web-application-development": {
    tr: {
      path: "/services/web-application-development",
      relatedLink: { href: "/blog/web-sitesi-ve-web-uygulamasi-farki", label: "Web sitesi mi, web uygulaması mı?" },
      seo: {
        title: "Web Uygulaması ve SaaS Geliştirme",
        description: "Müşteri portalı, yönetim paneli veya SaaS ürünü için web uygulaması geliştiriyoruz. Kullanıcı rolleri, veri güvenliği ve entegrasyonları birlikte planlayalım.",
      },
      keywords: ["web uygulaması geliştirme", "web uygulama şirketi", "SaaS geliştirme", "müşteri portalı", "yönetim paneli yazılımı", "React web uygulaması"],
      title: "İş akışınıza uygun",
      accent: "web uygulamaları",
      description: "Tarayıcıda çalışan, ekiplerin ve müşterilerin günlük işlemlerini hızlandıran güvenli web uygulamaları tasarlayıp geliştiriyoruz.",
      overviewTitle: "Web uygulaması geliştirme nedir?",
      overview: "Müşteri portalı, müşterinin kendi siparişlerini ve belgelerini görebildiği bir web uygulamasıdır. Örneğin bir bayi geçmiş siparişi tekrar oluşturabilir, satış ekibi fiyatı güncelleyebilir ve depo yalnızca onaylanan siparişleri görebilir. İlk sürümü planlarken bu üç rol için örnek bir siparişi baştan sona izleriz. Çalışma yöntemimiz, her adımın doğru kişiye açıldığını nasıl test edeceğimizi de kapsar.",
      capabilitiesTitle: "Geliştirdiğimiz web uygulamaları",
      capabilities: ["SaaS ürünleri ve abonelik sistemleri", "Müşteri ve bayi portalları", "Yönetim, raporlama ve operasyon panelleri", "Rezervasyon, sipariş ve başvuru sistemleri"],
      deliverablesTitle: "Uygulama geliştirme kapsamı",
      deliverables: ["Ürün keşfi ve kullanıcı rolleri", "Bilgi mimarisi ve çalışan prototip", "Frontend, backend ve veri katmanı", "Test, güvenlik, yayın ve izleme"],
      faqTitle: "Web uygulaması hakkında sık sorulanlar",
      faqs: [
        { question: "Web sitesi ile web uygulaması arasındaki fark nedir?", answer: "Web sitesi çoğunlukla bilgi sunar; web uygulaması kullanıcı girişi, veri işlemleri, kişiselleştirme ve iş akışları gibi etkileşimli özellikler içerir." },
        { question: "Web uygulaması mobil cihazlarda çalışır mı?", answer: "Evet. Arayüzü responsive tasarlar, temel iş akışlarını telefon, tablet ve masaüstünde kullanılabilir olacak şekilde geliştiririz." },
        { question: "Mevcut sistemlerle entegrasyon yapılabilir mi?", answer: "API sunan muhasebe, ödeme, CRM, e-posta ve operasyon sistemleriyle entegrasyon planlayabilir; veri akışını güvenli ve izlenebilir biçimde kurabiliriz." },
      ],
    },
    en: {
      path: "/services/web-application-development",
      relatedLink: { href: "/blog/website-vs-web-application", label: "Website or web application?" },
      seo: {
        title: "Web Application Development Company",
        description: "We build secure, fast and scalable web applications for SaaS products, customer portals, admin dashboards and operational tools.",
      },
      keywords: ["web application development", "web app development company", "SaaS development", "customer portal", "admin dashboard development", "React web application"],
      title: "Web applications",
      accent: "built around real workflows",
      description: "We design and build secure browser-based products that make everyday work faster for teams and customers.",
      overviewTitle: "What is web application development?",
      overview: "A customer portal is a web application where customers can access their own orders and documents. A dealer might repeat a past order, a sales rep update the price and the warehouse see only approved orders. We trace a sample order through those three roles. Our delivery process includes checking what each person can see and change.",
      capabilitiesTitle: "Web applications we build",
      capabilities: ["SaaS products and subscription systems", "Customer and partner portals", "Admin, reporting and operations dashboards", "Booking, ordering and application systems"],
      deliverablesTitle: "Application development scope",
      deliverables: ["Product discovery and user roles", "Information architecture and working prototype", "Frontend, backend and data layer", "Testing, security, deployment and monitoring"],
      faqTitle: "Web application frequently asked questions",
      faqs: [
        { question: "What is the difference between a website and a web application?", answer: "A website mainly presents information, while a web application includes interactive functions such as user accounts, data operations, personalization and business workflows." },
        { question: "Will the web application work on mobile devices?", answer: "Yes. We design responsive interfaces and make core workflows usable across phones, tablets and desktop screens." },
        { question: "Can the application integrate with our existing systems?", answer: "We can connect systems that provide APIs, including accounting, payment, CRM, email and operations tools, with secure and observable data flows." },
      ],
    },
  },
  "business-automation": {
    tr: {
      path: "/services/business-automation",
      relatedLink: { href: "/blog/is-sureci-otomasyonu-rehberi", label: "İş süreci otomasyonu rehberi" },
      seo: {
        title: "İş Süreçleri Otomasyonu ve Raporlama",
        description: "Aynı veriyi farklı sistemlere tekrar girmeyin. API entegrasyonuyla veri aktarımını, ekip bildirimlerini ve düzenli raporları otomatikleştiriyoruz.",
      },
      keywords: ["iş süreçleri otomasyonu", "iş akışı otomasyonu", "operasyon otomasyonu", "API entegrasyonu", "raporlama otomasyonu", "özel otomasyon yazılımı"],
      title: "Tekrarlayan işleri azaltan",
      accent: "iş otomasyonu",
      description: "Manuel veri girişi, takip, bildirim ve raporlama adımlarını güvenilir yazılım akışlarına dönüştürüyoruz.",
      overviewTitle: "İş süreçleri otomasyonu ne sağlar?",
      overview: "Bir siparişin her sabah Excel’den muhasebe programına girildiğini düşünün. İş süreci otomasyonu, dosyadaki sipariş numarasını kontrol eder, daha önce aktarılmış satırları atlar ve eksik müşteri bilgilerini inceleme için ayırır. Bu örnekte ilk adım, haftalık işlem sayısını ve düzeltmelere harcanan süreyi ölçmektir. Böylece özel yazılım ihtiyacını ve maliyetini mevcut iş yüküyle karşılaştırabilirsiniz.",
      capabilitiesTitle: "Otomasyon alanları",
      capabilities: ["Form, talep ve onay akışları", "CRM, muhasebe ve operasyon entegrasyonları", "E-posta, WhatsApp ve sistem bildirimleri", "Periyodik raporlama ve veri senkronizasyonu"],
      deliverablesTitle: "Otomasyon projesi kapsamı",
      deliverables: ["Süreç ve darboğaz analizi", "Entegrasyon ve veri akışı tasarımı", "Yönetim ekranı ve hata izleme", "Test, devreye alma ve ekip dokümantasyonu"],
      faqTitle: "İş otomasyonu hakkında sık sorulanlar",
      faqs: [
        { question: "Otomasyonun maliyeti ne zaman geri döner?", answer: "Örnek hesapta ayda 400 kayıt için işlem başına 3 dakika kazanmak 20 saat eder. Kontrol ve düzeltmeler 4 saat sürüyorsa net kazanç 16 saattir. Bu sürenin parasal karşılığından aylık giderleri çıkarın. Kalan tutar pozitifse kurulum bedelini bu tutara bölerek yaklaşık geri dönüş süresini ay olarak bulabilirsiniz." },
        { question: "Hangi işler otomasyona uygundur?", answer: "Belirli kurallarla tekrarlanan veri girişi, dosya aktarımı, bildirim, onay, raporlama ve sistemler arası eşitleme işleri iyi otomasyon adaylarıdır." },
        { question: "Kullandığımız mevcut programlar değişmek zorunda mı?", answer: "Her zaman değil. Mevcut araçlar API veya güvenli veri aktarımı destekliyorsa aralarında bağlantı kurarak süreci iyileştirebiliriz." },
        { question: "Otomasyon hata verdiğinde nasıl takip edilir?", answer: "Kritik adımlara kayıt, durum ve uyarı mekanizmaları ekleriz. Böylece başarısız işlemler görünür olur ve gerektiğinde güvenli biçimde yeniden çalıştırılabilir." },
      ],
    },
    en: {
      path: "/services/business-automation",
      relatedLink: { href: "/blog/business-process-automation-guide", label: "Business process automation guide" },
      seo: {
        title: "Business Process Automation Services",
        description: "We automate repetitive operations, data transfers, notifications and reporting with custom software and reliable API integrations.",
      },
      keywords: ["business process automation", "workflow automation", "operations automation", "API integration", "reporting automation", "custom automation software"],
      title: "Business automation",
      accent: "that removes repetitive work",
      description: "We turn manual data entry, tracking, notification and reporting steps into reliable software workflows.",
      overviewTitle: "What does business process automation improve?",
      overview: "Consider a team that copies orders from a spreadsheet into its accounting system each morning. An automated import can check order numbers, skip duplicates and flag missing customer details for review. Start by counting weekly orders and measuring time spent on corrections. You can then compare the cost of custom software with the work it would save.",
      capabilitiesTitle: "Automation opportunities",
      capabilities: ["Forms, requests and approval workflows", "CRM, accounting and operations integrations", "Email, WhatsApp and system notifications", "Scheduled reporting and data synchronization"],
      deliverablesTitle: "Automation project scope",
      deliverables: ["Process and bottleneck analysis", "Integration and data-flow design", "Admin interface and issue monitoring", "Testing, rollout and team documentation"],
      faqTitle: "Business automation frequently asked questions",
      faqs: [
        { question: "How can I estimate the payback period?", answer: "Saving three minutes on each of 400 monthly records would free up 20 hours. If reviews take four hours, that leaves 16 hours. Multiply that time by your hourly cost and subtract recurring fees. If the result is positive, divide setup cost by that monthly saving to estimate payback in months." },
        { question: "Which tasks are suitable for automation?", answer: "Rules-based data entry, file transfers, notifications, approvals, reporting and synchronization between systems are strong automation candidates." },
        { question: "Do we need to replace our current software?", answer: "Not always. If the existing tools support APIs or secure data exchange, we can connect them and improve the workflow around them." },
        { question: "How are automation failures monitored?", answer: "We add logging, status and alert mechanisms to critical steps so failed operations are visible and can be retried safely when required." },
      ],
    },
  },
  "ui-ux-design": {
    tr: {
      path: "/services/ui-ux-design",
      relatedLink: { href: "/projects", label: "Arayüz tasarımı proje örnekleri" },
      seo: {
        title: "Web ve Mobil Ürünler İçin UI/UX Tasarım Ajansı",
        description: "Web ve mobil uygulama arayüzleri tasarlıyoruz. SaaS ürününüz için kullanıcı akışlarını, etkileşimli prototipi ve tasarım sistemini birlikte planlayalım.",
      },
      keywords: ["UI UX tasarım", "ürün tasarımı", "SaaS arayüz tasarımı", "mobil uygulama tasarımı", "wireframe", "tasarım sistemi"],
      title: "Karmaşık ürünler için",
      accent: "sade UI/UX tasarımı",
      description: "Kullanıcının ne yapacağını hızlıca anladığı, ekiplerin tutarlı biçimde geliştirebildiği dijital ürün arayüzleri tasarlıyoruz.",
      overviewTitle: "UI/UX tasarım süreci nasıl ilerler?",
      overview: "Bir sipariş ekranını değerlendirirken kullanıcının yanlış ürünü nasıl düzelttiğine, kesinti sonrası nereden devam ettiğine ve kaydın tamamlandığını nasıl anladığına bakarız. İnci Kuyumculuk projesinde ürün aramasını üst menüye yerleştirdik. Böylece modeli bilen bir ziyaretçi koleksiyonları tek tek gezmeden aramaya geçebiliyor.",
      capabilitiesTitle: "Tasarladığımız deneyimler",
      capabilities: ["SaaS ve yönetim paneli arayüzleri", "Web ve mobil uygulama akışları", "Wireframe ve tıklanabilir prototipler", "Tasarım sistemi ve bileşen kütüphanesi"],
      deliverablesTitle: "UI/UX teslim kapsamı",
      deliverables: ["Kullanıcı rolleri ve deneyim haritası", "Bilgi mimarisi ve temel akışlar", "Responsive arayüz ve prototip", "Bileşenler, durumlar ve geliştirici notları"],
      faqTitle: "UI/UX tasarım hakkında sık sorulanlar",
      faqs: [
        { question: "Bir UI/UX ajansının teslimatını nasıl kontrol ederim?", answer: "Ekibinizden birine prototipte örnek bir siparişi değiştirip kaydetmesini isteyin. Hata mesajı, boş liste, yükleme ve başarı durumlarını ayrı ayrı inceleyin. Geliştiricinin mobil görünümü ve bileşen davranışlarını tasarım dosyasından okuyabildiğini kontrol edin." },
        { question: "UI ve UX arasındaki fark nedir?", answer: "UX ürünün akışını, bilgi yapısını ve kullanım kolaylığını; UI ise bu deneyimin görsel arayüzünü, bileşenlerini ve etkileşim dilini tanımlar." },
        { question: "Sadece tasarım teslimi yapıyor musunuz?", answer: "Evet. Tasarımı, prototipi, bileşen durumlarını ve geliştirici notlarını teslim edebiliriz. İstenirse frontend geliştirmeyi de aynı ekipte sürdürebiliriz." },
        { question: "Mevcut ürün arayüzünü iyileştirebilir misiniz?", answer: "Evet. Mevcut akışları, tutarsızlıkları ve kullanıcı sürtünmelerini inceler; öncelikli ekranlardan başlayarak uygulanabilir bir iyileştirme planı hazırlarız." },
      ],
    },
    en: {
      path: "/services/ui-ux-design",
      relatedLink: { href: "/projects", label: "Interface design project examples" },
      seo: {
        title: "UI/UX Design and Product Interfaces",
        description: "We create user flows, wireframes, prototypes, interface design and design systems for SaaS, web applications and mobile products.",
      },
      keywords: ["UI UX design", "product design", "SaaS interface design", "mobile app design", "wireframe", "design system"],
      title: "Clear UI/UX design",
      accent: "for complex products",
      description: "We design digital product interfaces that users understand quickly and product teams can build consistently.",
      overviewTitle: "How does the UI/UX design process work?",
      overview: "When reviewing an order screen, we check how people correct the wrong item, resume after an interruption and confirm that a change was saved. For İnci Kuyumculuk we put product search in the main navigation so visitors who already know the design can find it without going through each collection.",
      capabilitiesTitle: "Experiences we design",
      capabilities: ["SaaS and admin dashboard interfaces", "Web and mobile application flows", "Wireframes and clickable prototypes", "Design systems and component libraries"],
      deliverablesTitle: "UI/UX delivery scope",
      deliverables: ["User roles and experience map", "Information architecture and core flows", "Responsive interface and prototype", "Components, states and developer notes"],
      faqTitle: "UI/UX design frequently asked questions",
      faqs: [
        { question: "How can I evaluate a UI/UX agency’s handover?", answer: "Ask someone on your team to change and save an order in the prototype. Check empty lists, loading states, errors and confirmation messages. Make sure a developer can identify mobile layouts and component behaviour in the design file." },
        { question: "What is the difference between UI and UX?", answer: "UX defines product flow, information structure and usability, while UI defines the visual interface, components and interaction language that deliver that experience." },
        { question: "Can you deliver design without development?", answer: "Yes. We can deliver the interface, prototype, component states and developer notes. Frontend development can also continue with the same team when required." },
        { question: "Can you improve an existing product interface?", answer: "Yes. We review current flows, inconsistencies and user friction, then prepare an actionable improvement plan starting with priority screens." },
      ],
    },
  },
}

export function isServicePageSlug(value: string): value is ServicePageSlug {
  return servicePageSlugs.includes(value as ServicePageSlug)
}

export function getServicePage(slug: string, locale: Locale) {
  return isServicePageSlug(slug) ? pages[slug][locale] : undefined
}
