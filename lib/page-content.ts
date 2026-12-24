import type { LucideIcon } from "lucide-react"

import { getInquiryMailto } from "@/lib/contact-links"
import type { Locale } from "@/lib/i18n"
import { getContactOptions } from "@/lib/shell-content"
import { siteConfig } from "@/lib/site-config"

type HeaderContent = {
  title: string
  gradientText?: string
  description: string
  primaryHref?: string
  primaryLabel?: string
  secondaryHref?: string
  secondaryLabel?: string
}

type AboutCard = {
  title: string
  description: string
}

type ServiceDetail = {
  id: string
  title: string
  outcome: string
  items: string[]
}

type ProjectCTA = {
  href: string
  label: string
}

type ContactOption = {
  title: string
  value: string
  href: string
  icon: LucideIcon
}

type ContactContent = {
  header: HeaderContent
  noteTitle: string
  noteDescription: string
  tags: string[]
  emailHref: string
  emailLabel: string
  messagingLabel: string
  options: ContactOption[]
}

type ServicesContent = {
  header: HeaderContent
  detailsTitle: string
  details: ServiceDetail[]
}

type ProjectsContent = {
  header: HeaderContent
  cta: ProjectCTA
}

type AboutContent = {
  header: HeaderContent
  cards: AboutCard[]
}

type TestimonialsContent = {
  header: HeaderContent
}

type LogoContent = {
  header: HeaderContent
  sections: Array<{
    title: string
    description: string
    points: string[]
  }>
}

type ApproachContent = {
  header: HeaderContent
  processTitle: string
  processIntro: string
  process: Array<{ phase: string; title: string; description: string }>
}

const aboutPageContent: Record<Locale, AboutContent> = {
  tr: {
    header: {
      title: "Tasarım ve yazılım",
      gradientText: "aynı ekipte.",
      description:
        "Adakan Software olarak önce işinizi nasıl yürüttüğünüzü dinliyoruz. Sitenize gelen ilk sorudan siparişin teslimine kadar müşterilerinizin ve ekibinizin kullandığı ekranları birlikte tasarlayıp geliştiriyoruz.",
      secondaryHref: "/projects",
      secondaryLabel: "Projeleri inceleyin",
    },
    cards: [
      {
        title: "Önce sizi dinliyoruz",
        description: "Müşterilerinizin en sık sorduğu soruları ve ekibinize zaman kaybettiren işleri öğreniyoruz. Öncelikleri bu örneklerle belirliyoruz.",
      },
      {
        title: "Ekranları birlikte inceliyoruz",
        description: "Bir müşteri nasıl teklif isteyecek? Talebi ekibiniz nerede görecek? Bu adımları tasarım üzerinde birlikte değerlendiriyoruz.",
      },
      {
        title: "Yayından sonrasını düşünüyoruz",
        description: "Sık değişen içerikleri belirliyor, ekibinizin bunları nasıl güncelleyeceğini en baştan planlıyoruz.",
      },
    ],
  },
  en: {
    header: {
      title: "One team for",
      gradientText: "design and development.",
      description:
        "At Adakan Software, we start by learning how you work. Then we design and build the screens your customers and staff use, from the first enquiry to the final delivery.",
      primaryHref: "/en/contact",
      primaryLabel: "Start a Project",
      secondaryHref: "/en/projects",
      secondaryLabel: "View Projects",
    },
    cards: [
      {
        title: "We start by listening",
        description: "We ask what customers call about most often and which tasks slow your team down. Those examples help us decide what to tackle first.",
      },
      {
        title: "We walk through the design together",
        description: "How will a customer request a quote? Where will your team see it? We review each step with you before development.",
      },
      {
        title: "We plan for life after launch",
        description: "We identify the content that changes most often and plan how your team will keep it up to date.",
      },
    ],
  },
}

const approachPageContent: Record<Locale, ApproachContent> = {
  tr: {
    header: {
      title: "Önce strateji,",
      gradientText: "sonra zanaat",
      description:
        "Güzel görünen ama hedefe bağlanmayan işlerden kaçınırız. Her kararın marka, kullanıcı ve teknik sürdürülebilirlik tarafında bir nedeni olmalı.",
      secondaryHref: "/services",
      secondaryLabel: "Hizmetleri Gör",
    },
    processTitle: "Bir proje nasıl ilerler",
    processIntro:
      "Her proje farklıdır ama çalışma ritmi aynıdır. Kapsam netleşmeden tasarım, tasarım onaylanmadan kod başlamaz; her adımda ne teslim edildiğini bilirsin.",
    process: [
      {
        phase: "01",
        title: "Tanışma ve kapsam",
        description: "Hedefini, hedef kitleni ve başarı ölçütünü konuşuruz. Çıkan net kapsam dokümanı, teklifin ve takvimin temelidir.",
      },
      {
        phase: "02",
        title: "Strateji ve plan",
        description: "Sayfa akışı, içerik öncelikleri ve teknik kararlar bu aşamada kesinleşir. Onaylanmadan üretim başlamaz.",
      },
      {
        phase: "03",
        title: "Tasarım",
        description: "Önce yön, sonra detay. Tipografi, renk ve düzen kararları markaya bağlı kalır; her ekran gönderilmeden önce test edilir.",
      },
      {
        phase: "04",
        title: "Geliştirme",
        description: "Tasarım birebir koda taşınır. Performans, erişilebilirlik ve SEO proje sonunda değil, her adımda kontrol edilir.",
      },
      {
        phase: "05",
        title: "Yayın ve devir",
        description: "Yayın öncesi kontroller, yönetim paneli eğitimi ve devir dokümanı. Sitenin sahibi sensin; bize bağlı kalmazsın.",
      },
      {
        phase: "06",
        title: "Yayın sonrası",
        description: "Yayın sonrası ilk ay kapsam içi hata düzeltme dahildir; yeni özellikler hariçtir. Aylık bakım isteğe bağlıdır.",
      },
    ],
  },
  en: {
    header: {
      title: "Strategy first,",
      gradientText: "craft second",
      description:
        "We avoid work that looks good but does not connect to a goal. Every decision should have a reason for the brand, the user, and long-term maintainability.",
      primaryHref: "/en/contact",
      primaryLabel: "Start a Project",
      secondaryHref: "/en/services",
      secondaryLabel: "View Services",
    },
    processTitle: "How a project runs",
    processIntro:
      "Every project is different, but the rhythm is the same. No design before the scope is clear, no code before the design is approved; you always know what is being delivered.",
    process: [
      {
        phase: "01",
        title: "Introduction and scope",
        description: "We discuss your goals, audience, and success criteria. The resulting scope document anchors the offer and the timeline.",
      },
      {
        phase: "02",
        title: "Strategy and plan",
        description: "Page flow, content priorities, and technical decisions are settled here. Production does not start before approval.",
      },
      {
        phase: "03",
        title: "Design",
        description: "Direction first, detail second. Typography, color, and layout decisions stay true to the brand; every screen is tested before it is sent.",
      },
      {
        phase: "04",
        title: "Development",
        description: "The design is translated to code faithfully. Performance, accessibility, and SEO are checked at every step, not at the end.",
      },
      {
        phase: "05",
        title: "Launch and handover",
        description: "Pre-launch checks, admin training, and handover documentation. You own the site; you are not tied to us.",
      },
      {
        phase: "06",
        title: "After launch",
        description: "In-scope bug fixes are included for the first month; new features are excluded. Monthly maintenance is optional.",
      },
    ],
  },
}

const servicesPageContent: Record<Locale, ServicesContent> = {
  tr: {
    header: {
      title: "Müşterileriniz için bir site,",
      gradientText: "ekibiniz için yazılım.",
      description:
        "Bir müşteri telefondan teklif istediğinde ekibiniz bu talebi nasıl takip ediyor? Web sitenizi, yönetim panelinizi ve aralarındaki bağlantıyı işinize göre tasarlıyoruz.",
      secondaryHref: "/projects",
      secondaryLabel: "Projeleri İncele",
    },
    detailsTitle: "Hızlı yönlendirme",
    details: [
      {
        id: "web-design",
        title: "Web Tasarım",
        outcome: "Ziyaretçileriniz hizmetlerinizi inceleyip telefondan kolayca teklif isteyebilsin.",
        items: ["Kurumsal web sitesi", "Landing page", "E-ticaret vitrinleri", "SEO uyumlu sayfa mimarisi"],
      },
      {
        id: "brand-identity",
        title: "Logo Tasarımı",
        outcome: "Logonuzu açık ve koyu zeminlerde, farklı boyutlarda deniyoruz. Teslim dosyalarını ve revizyon sayısını baştan belirliyoruz.",
        items: ["Logo konsepti", "Revizyon turları", "Açık/koyu versiyon", "SVG ve PNG teslimi"],
      },
      {
        id: "ui-ux",
        title: "UI/UX Tasarım",
        outcome: "Müşterinizin ilk ekrandan rezervasyon onayına kadar izlediği yolu kısaltıyoruz.",
        items: ["SaaS panel tasarımı", "Mobil uygulama arayüzleri", "Wireframe ve prototip", "Kullanıcı yolculuğu"],
      },
      {
        id: "software-development",
        title: "Özel Yazılım Geliştirme",
        outcome: "Ekibiniz siparişleri, stok durumunu ve ödemeleri farklı tablolarda aramak yerine tek panelden izleyebilsin.",
        items: ["Web uygulaması", "Yönetim paneli", "API entegrasyonu", "İş akışı otomasyonu"],
      },
      {
        id: "frontend",
        title: "Frontend Geliştirme",
        outcome: "Onayladığınız tasarımları telefon, tablet ve bilgisayarda hızlı açılan Next.js sayfalarına dönüştürüyoruz.",
        items: ["Next.js geliştirme", "Responsive uygulama", "Animasyon sistemi", "Performans optimizasyonu"],
      },
    ],
  },
  en: {
    header: {
      title: "Websites for customers.",
      gradientText: "Software for teams.",
      description:
        "When a customer requests a quote on their phone, what happens next? We design your website, your dashboard and the connection between them around how your team handles each enquiry.",
      primaryHref: "/en/contact",
      primaryLabel: "Start a Project",
      secondaryHref: "/en/projects",
      secondaryLabel: "View Projects",
    },
    detailsTitle: "Quick navigation",
    details: [
      {
        id: "web-design",
        title: "Web Design",
        outcome: "Help visitors explore your services and request a quote from their phone.",
        items: ["Corporate websites", "Landing pages", "E-commerce storefronts", "SEO-friendly page architecture"],
      },
      {
        id: "brand-identity",
        title: "Logo Design",
        outcome: "We check your logo at different sizes on light and dark backgrounds and agree on file formats and revisions up front.",
        items: ["Logo concept", "Revision rounds", "Light/dark versions", "SVG and PNG delivery"],
      },
      {
        id: "ui-ux",
        title: "UI/UX Design",
        outcome: "We shorten the path from the first screen to a confirmed booking.",
        items: ["SaaS dashboard design", "Mobile app interfaces", "Wireframes and prototypes", "User journeys"],
      },
      {
        id: "software-development",
        title: "Custom Software Development",
        outcome: "Track orders, stock and payments in one dashboard instead of searching across spreadsheets.",
        items: ["Web applications", "Admin dashboards", "API integrations", "Workflow automation"],
      },
      {
        id: "frontend",
        title: "Frontend Development",
        outcome: "We turn approved designs into fast-loading Next.js pages for phones, tablets and desktops.",
        items: ["Next.js development", "Responsive implementation", "Motion systems", "Performance optimization"],
      },
    ],
  },
}

const projectsPageContent: Record<Locale, ProjectsContent> = {
  tr: {
    header: {
      title: "Projelerimiz",
      gradientText: "nasıl çalışıyor?",
      description:
        "Z Grup ve Salihoğulları için hazırladığımız sitelerde müşterilerin hizmetleri nasıl karşılaştırdığını, filoyu nasıl incelediğini ve teklif için firmaya nasıl ulaştığını görün.",
      primaryHref: "/contact",
      primaryLabel: "Benzer bir proje konuşalım",
      secondaryHref: "/services",
      secondaryLabel: "Hizmetleri Gör",
    },
    cta: {
      href: "/contact",
      label: "Projeni konuşalım",
    },
  },
  en: {
    header: {
      title: "Our work",
      gradientText: "in action.",
      description:
        "Explore the websites we built for Z Grup and Salihoğulları. See how visitors compare services, browse equipment and get in touch for a quote.",
      primaryHref: "/en/contact",
      primaryLabel: "Discuss a similar project",
      secondaryHref: "/en/services",
      secondaryLabel: "View Services",
    },
    cta: {
      href: "/en/contact",
      label: "Let's discuss your project",
    },
  },
}

const contactPageContent: Record<Locale, ContactContent> = {
  tr: {
    header: {
      title: "Bize projenizi",
      gradientText: "anlatın.",
      description:
        "Başlamak için birkaç cümle yeterli. Ne yapmak istediğinizi ve bugün sizi neyin zorladığını yazın. Kapsamı ve takvimi birlikte belirleyelim.",
      primaryHref: "#contact-form",
      primaryLabel: "Proje formuna geçin",
      secondaryHref: "/services",
      secondaryLabel: "Hizmetleri Gör",
    },
    noteTitle: "Neler yazabilirsiniz?",
    noteDescription:
      "Varsa mevcut sitenizi ve hedeflediğiniz tarihi paylaşın. Henüz bir paket seçmediyseniz ihtiyacınızı kendi sözlerinizle anlatabilirsiniz.",
    tags: ["Web sitesi", "Logo tasarımı", "UI/UX", "Frontend geliştirme"],
    emailHref: getInquiryMailto(siteConfig.email, "tr"),
    emailLabel: siteConfig.email,
    messagingLabel: "WhatsApp",
    options: getContactOptions("tr"),
  },
  en: {
    header: {
      title: "Tell us about",
      gradientText: "your project.",
      description:
        "A few sentences are enough. Tell us what you want to do and what’s getting in the way. We’ll work out the scope and timeline together.",
      primaryHref: "#contact-form",
      primaryLabel: "Go to the project form",
      secondaryHref: "/en/services",
      secondaryLabel: "View Services",
    },
    noteTitle: "What should I include?",
    noteDescription: "Share your current site and target date if you have them. If you’re unsure which package fits, just describe what you need.",
    tags: ["Website", "Logo design", "UI/UX", "Frontend development"],
    emailHref: getInquiryMailto(siteConfig.email, "en"),
    emailLabel: siteConfig.email,
    messagingLabel: "WhatsApp",
    options: getContactOptions("en"),
  },
}

const logoPageContent: Record<Locale, LogoContent> = {
  tr: {
    header: {
      title: "Logo tasarımı.",
      gradientText: "Markana özel, kullanıma hazır.",
      description:
        "Logo tasarımı sunuyoruz. Konsept, revizyon ve teslim dosyaları seçilen pakete göre belirlenir; kurumsal kimlik çalışması dahil değildir.",
      primaryHref: "/contact",
      primaryLabel: "Logo Projesi Başlat",
      secondaryHref: "/pricing/logo",
      secondaryLabel: "Logo Paketlerini İncele",
    },
    sections: [
      {
        title: "Stratejik işaret",
        description: "Sektör, hedef kitle ve marka tonuna göre ilk algıyı taşıyan net bir logo sistemi kurarız.",
        points: ["Ana logo", "Alternatif kullanım", "Sembol ve wordmark"],
      },
      {
        title: "Logo varyasyonları",
        description: "Açık/koyu versiyonları hazırlarız. Premium pakette yatay, dikey ve ikon varyasyonları da bulunur.",
        points: ["Açık/koyu versiyon", "Yatay/dikey kullanım", "İkon varyasyonu"],
      },
      {
        title: "Teslim sistemi",
        description: "Dosyaları gerçek kullanım senaryolarına hazır, düzenli ve ölçeklenebilir şekilde teslim ederiz.",
        points: ["SVG/PNG", "Koyu/açık versiyon", "Premium: kaynak dosya"],
      },
    ],
  },
  en: {
    header: {
      title: "Logo design.",
      gradientText: "Made for your brand. Ready to use.",
      description:
        "We provide logo design. Concepts, revision rounds and delivery files depend on the selected package; corporate identity work is not included.",
      primaryHref: "/en/contact",
      primaryLabel: "Start a Logo Project",
      secondaryHref: "/en/pricing/logo",
      secondaryLabel: "Explore Logo Packages",
    },
    sections: [
      {
        title: "Strategic mark",
        description: "We build a clear logo system shaped by your market, audience, and brand tone.",
        points: ["Primary logo", "Alternate lockups", "Symbol and wordmark"],
      },
      {
        title: "Logo variations",
        description: "We prepare light/dark versions. The Premium package also includes horizontal, vertical and icon variations.",
        points: ["Light/dark versions", "Horizontal/vertical use", "Icon variation"],
      },
      {
        title: "Delivery system",
        description: "Assets are delivered cleanly for real usage scenarios, from web to print.",
        points: ["SVG/PNG", "Dark/light versions", "Premium: source file"],
      },
    ],
  },
}

const pricingPageContent: Record<Locale, HeaderContent> = {
  tr: {
    title: "Net kapsam,",
    gradientText: "net yatırım",
    description: "Logo tasarımı, tek seferlik web sitesi projeleri ve yazılım ürünlerinin kurulum + aylık bakım kapsamlarını ayrı inceleyin.",
  },
  en: {
    title: "Clear scope,",
    gradientText: "clear investment",
    description: "Explore logo design, one-off website projects and software setup plus monthly maintenance separately.",
  },
}

const testimonialsPageContent: Record<Locale, TestimonialsContent> = {
  tr: {
    header: {
      title: "İş ortaklarımızdan",
      gradientText: "gerçek geri bildirimler",
      description:
        "Tasarımın kalitesi kadar sürecin netliği de önemli. İş ortaklarımızın öne çıkardığı şey; anlaşılır iletişim, doğru öncelik ve teslim sonrası kullanılabilirlik.",
      secondaryHref: "/projects",
      secondaryLabel: "Projeleri İncele",
    },
  },
  en: {
    header: {
      title: "Real feedback",
      gradientText: "from partners",
      description:
        "The quality of the process matters as much as the quality of design. Our partners value clear communication, right priorities, and usable delivery.",
      primaryHref: "/en/contact",
      primaryLabel: "Start a Project",
      secondaryHref: "/en/projects",
      secondaryLabel: "View Projects",
    },
  },
}

export function getAboutPageContent(locale: Locale) {
  return aboutPageContent[locale]
}

export function getApproachPageContent(locale: Locale) {
  return approachPageContent[locale]
}

export function getServicesPageContent(locale: Locale) {
  return servicesPageContent[locale]
}

export function getProjectsPageContent(locale: Locale) {
  return projectsPageContent[locale]
}

export function getContactPageContent(locale: Locale) {
  return contactPageContent[locale]
}

export function getLogoPageContent(locale: Locale) {
  return logoPageContent[locale]
}

export function getTestimonialsPageContent(locale: Locale) {
  return testimonialsPageContent[locale]
}

export function getPricingPageContent(locale: Locale) {
  return pricingPageContent[locale]
}
