import type { Locale } from "./i18n"

type LogoServiceContent = {
  title: string
  description: string
  processTitle: string
  steps: Array<{ title: string; description: string }>
  pricingTitle: string
  pricingDescription: string
  pricingLink: string
  faqTitle: string
  faqs: Array<{ question: string; answer: string }>
  guideTitle: string
  guideDescription: string
  guideLink: string
}

export const logoServiceContent: Record<Locale, LogoServiceContent> = {
  tr: {
    title: "İşletmeniz için logo tasarımı nasıl ilerler?",
    description: "Logo tasarımı; işletme adınızı, hizmetinizi ve hedef kitlenizi temsil eden işaretin hazırlanmasıdır. Adakan Software, Türkiye genelindeki işletmelerle uzaktan çalışır. İhtiyaçları yazılı olarak netleştirir; seçilen paketin konsept, revizyon ve dosya kapsamına göre ilerleriz.",
    processTitle: "Brief'ten teslim dosyalarına",
    steps: [
      { title: "İhtiyacı netleştirme", description: "İşletme adını, sektörünüzü, hedef müşterinizi ve kullanım alanlarını paylaşın. Beğendiğiniz örneklerin nedenlerini birlikte değerlendirelim." },
      { title: "Konseptleri değerlendirme", description: "Seçilen paketteki konsept sayısına göre tasarım yönlerini değerlendirin. Kararı, yalnızca sunum görseline değil gerçek kullanım ihtiyacına göre verin." },
      { title: "Seçilen yönü geliştirme", description: "Geri bildirimleri bir turda toplayın. Seçilen konsepti paket kapsamındaki revizyon turlarıyla geliştirelim; ek talepleri ayrıca netleştirelim." },
      { title: "Dosyaları teslim alma", description: "SVG ve PNG dosyalarını, açık/koyu sürümleri ve pakete dahil varyasyonları teslim alın. Premium pakette kaynak dosya da bulunur." },
    ],
    pricingTitle: "Logo tasarımı paketleri",
    pricingDescription: "Başlangıç fiyatlarını aşağıda görebilirsiniz. Konsept sayısı, revizyon turları ve varyasyonlar pakete göre değişir; ayrıntılı teslim listesini karşılaştırın.",
    pricingLink: "Paket kapsamlarını karşılaştır",
    faqTitle: "Logo tasarımı hakkında sorulanlar",
    faqs: [
      { question: "Logo tasarımı fiyatını ne belirler?", answer: "Konsept sayısı, revizyon turları, hazırlanacak varyasyonlar ve teslim dosyaları kapsamı belirler. Temel, Standart ve Premium paketlerin güncel başlangıç fiyatları ile teslim listeleri logo paketleri sayfasında yer alır." },
      { question: "Logo hangi dosya türlerinde teslim edilir?", answer: "SVG ve PNG dosyaları teslim edilir. Açık/koyu versiyonlar hazırlanır; yatay, dikey ve ikon varyasyonlarının kapsamı seçilen pakete göre değişir. Kaynak dosya Premium pakete dahildir." },
      { question: "Logo tasarımı ne kadar sürer?", answer: "Takvim, brief ve seçilen kapsam netleştikten sonra teklif aşamasında belirlenir. Konsept sayısı, revizyonlar ve geri bildirim süreleri takvimi etkiler; her proje için aynı süreyi vaat etmiyoruz." },
      { question: "Logo tasarımı kurumsal kimlik çalışmasını kapsar mı?", answer: "Hayır. Logo paketleri yalnızca logo çalışmasını kapsar. Kartvizit, antetli kağıt, sosyal medya şablonları ve kapsamlı marka rehberi dahil değildir." },
      { question: "Farklı şehirlerden çalışabilir miyiz?", answer: "Evet. İhtiyaçları, tasarım incelemelerini ve geri bildirimleri uzaktan yürütebiliriz. İşletme adınızı, verdiğiniz hizmeti ve logonun kullanılacağı alanları iletişim formunda paylaşmanız başlangıç için yeterlidir." },
    ],
    guideTitle: "Logo teklifini değerlendirirken",
    guideDescription: "Konsept ile revizyonun farkını, küçük boyutta kullanım kontrollerini ve SVG/PNG teslimini öğrenin. Hangi paketin ihtiyacınıza uyduğunu daha net seçin.",
    guideLink: "Logo seçimi ve teslim rehberini oku",
  },
  en: {
    title: "How does logo design for your business work?",
    description: "Logo design creates the mark representing your business name, services and audience. Adakan Software works remotely with businesses in Turkey and international teams. We agree on the brief in writing and follow the concept, revision and delivery scope of your chosen package.",
    processTitle: "From brief to delivered files",
    steps: [
      { title: "Define the need", description: "Share your business name, sector, audience and intended uses. Explain why you like your reference examples so we can discuss a useful direction." },
      { title: "Review the concepts", description: "Compare the design directions included in your chosen package. Evaluate how they work in real use, not only in presentation mockups." },
      { title: "Develop the selected direction", description: "Collect feedback into each revision round. We refine the selected concept within the package scope and agree on extra requests separately." },
      { title: "Receive your files", description: "Receive SVG and PNG files, light/dark versions and the variations included in the package. Premium also includes the source file." },
    ],
    pricingTitle: "Logo design packages",
    pricingDescription: "Starting prices are shown below. Concept counts, revision rounds and variations differ by package; compare the detailed delivery lists before choosing.",
    pricingLink: "Compare package scopes",
    faqTitle: "Questions about logo design",
    faqs: [
      { question: "What determines the price of logo design?", answer: "Concept counts, revision rounds, variations and delivery files determine the scope. Current starting prices and delivery lists for Basic, Standard and Premium are available on the logo pricing page." },
      { question: "Which logo files will I receive?", answer: "SVG and PNG files are included. We prepare light/dark versions; horizontal, vertical and icon variations depend on your package. The source file is included in Premium." },
      { question: "How long does logo design take?", answer: "The schedule is agreed during the proposal stage once the brief and scope are clear. Concept counts, revisions and feedback time affect delivery; we do not promise the same turnaround for every project." },
      { question: "Does logo design include corporate identity work?", answer: "No. Logo packages cover logo work only. Business cards, letterheads, social templates and a comprehensive brand guide are not included." },
      { question: "Can we work together remotely?", answer: "Yes. Discovery, design reviews and feedback can be handled remotely. Share your business name, services and intended logo uses through the contact form to get started." },
    ],
    guideTitle: "Before you choose a logo quote",
    guideDescription: "Learn how concepts differ from revisions, how to check small-scale use and what SVG/PNG delivery means. Choose a package around your practical needs.",
    guideLink: "Read the logo selection and delivery guide",
  },
}
