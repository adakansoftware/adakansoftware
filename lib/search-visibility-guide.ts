import type { BlogPost } from "./blog-posts"
import type { Locale } from "./i18n"

export const searchVisibilityGuide = {
  tr: {
    slug: "seo-geo-hizmeti-teklif-rehberi",
    category: "SEO ve GEO",
    title: "SEO ve GEO hizmeti alırken teklifte ne aramalısınız?",
    excerpt: "Bir kuyumcu ve bir hafriyat firması üzerinden hangi sayfaların iyileştirileceğini, teklifin nasıl karşılaştırılacağını ve sonuçların nasıl ölçüleceğini inceleyin.",
    seo: {
      title: "SEO ve GEO Hizmeti Neleri Kapsar? Teklif Rehberi",
      description: "SEO ve GEO tekliflerini karşılaştırın. Teknik denetim, içerik, yapay zekâ görünürlüğü ve müşteri talepleri için örnek teslim ve ölçüm planını inceleyin.",
      keywords: ["SEO ve GEO hizmeti", "teknik SEO denetimi", "yapay zekâ arama görünürlüğü", "SEO teklifi"],
    },
    readingTime: "3 dk",
    sections: [
      {
        heading: "Müşteri sizi hangi soruyla bulmalı?",
        paragraphs: [
          "SEO, müşterinin aradığı ürün veya hizmete uygun sayfayı bulmasını kolaylaştırır. GEO, üretken yapay zekâ sistemlerinin yanıt oluştururken sitenizdeki bilgiyi doğru yorumlayıp kaynak olarak kullanabilmesine odaklanır. İkisi için de işe müşteriden gelen gerçek bir soruyla başlayabilirsiniz.",
          "Örneğin Van’da alyans arayan birinin ilk sorusu beğendiği modeli nerede deneyebileceği olabilir. İnci Kuyumculuk için hazırladığımız katalogda ürün referansı, mağazayla iletişim ve yol tarifi bu kararı destekliyor. Bu örnekte teklifinize bir kabul ölçütü yazabilirsiniz. Ziyaretçi telefonda modeli açabilmeli, referansı bulabilmeli ve mağazaya ulaşabilmeli.",
        ],
      },
      {
        heading: "Teknik denetimin sonunda ne teslim edilir?",
        paragraphs: [
          "Ajansın örnek bir adres üzerinden sorunu nasıl tespit ettiğini, kimin düzelteceğini ve düzeltmenin nasıl sınanacağını göstermesini isteyin. Örneğin İngilizce hizmet sayfası arama motoruna Türkçe adresi asıl sayfa olarak bildiriyorsa iki dilin adresleri ve birbirlerine verdikleri bağlantılar birlikte incelenmeli.",
          "Bir denetim raporunda bulgularla uygulama işlerini ayrı tutun. Bir yönlendirme listesinin hazırlanması ile yönlendirmelerin yayına alınması farklı teslimlerdir. Eski bağlantıyı açtığınızda aradığınız hizmete ulaştığınızı ve yeni sayfanın doğru dilde olduğunu kontrol edin.",
        ],
        bullets: ["Etkilenen adres ve mevcut durum", "Önerilen düzeltme ve sorumlu kişi", "Yayın tarihi ve canlı kontrol sonucu"],
      },
      {
        heading: "GEO çalışmasında hangi iddiaları kontrol edebilirsiniz?",
        paragraphs: [
          "Salihoğulları Hafriyat projesinde hizmetleri ve makine filosunu ayrı sayfalarda sunduk. Benzer bir sitede “İş makinesi taşıma teklifi için hangi bilgiler gerekir?” sorusunu deneyin. Yanıtta adı geçen hizmeti, istenen bilgileri ve gösterilen kaynağı karşılaştırın. Araç listesi tek başına belirli bir gün için müsaitlik kanıtı sayılmaz.",
          "Aynı soruyu farklı tarihlerde kontrol ederken kullanılan ürünü, dili, tarihi ve kaynak adresini kaydedin. Marka adının geçmesi, sitenize bağlantı verilmesi ve müşterinin size ulaşması üç ayrı sonuçtur. Tek bir ekran görüntüsüyle düzenli görünürlük ölçülemez.",
        ],
      },
      {
        heading: "Tek seferlik bedelle aylık maliyeti nasıl karşılaştırırsınız?",
        paragraphs: [
          "İki teklif için aynı süreyi ve aynı teslimleri seçin. Örnek bir hesapta ilk denetim ve uygulama 15.000 TL, aylık takip 5.000 TL ise üç aylık toplam 30.000 TL olur. Bu rakamlar hesaplama örneğidir. Adakan Software’in hizmet tarifesi değildir. İçerik yazımı, çeviri ve geliştirici süresinin hangi kaleme dahil olduğunu ayrıca sorun.",
          "İlk raporda markanızı içeren sorguları hizmet aramalarından ayırın. Örneğin 200 gösterimden 8 tıklama aldığınızda tıklama oranı %4 olur. Sonraki dönemde 400 gösterim ve 12 tıklama %3 eder. Tıklama sayısı artmış, oran düşmüştür. Hangi dönemin daha değerli olduğunu anlamak için kaç geçerli teklif talebi geldiğine bakın.",
        ],
      },
    ],
    faqs: [
      { question: "Google’ın yapay zekâ sonuçları için llms.txt şart mı?", answer: "Hayır. Google bu dosyayı üretken arama sonuçları için kullanmadığını belirtiyor. Önce ilgili sayfanın taranabildiğini ve müşterinin aradığı bilginin sayfada okunabildiğini kontrol edin." },
      { question: "SEO için yeni bir web sitesi gerekir mi?", answer: "Mevcut sitede metinler, sayfa adresleri, dil bağlantıları ve yönlendirmeler düzenlenebiliyorsa önce sorunlu sayfaları iyileştirebilirsiniz. Yeniden geliştirme kararını teknik kısıtlar ve maliyete göre verin." },
      { question: "Görüşmeye ne hazırlamalıyım?", answer: "Web adresinizi, öncelikli iki hizmetinizi ve müşterilerden gelen üç soruyu hazırlayın. Varsa Search Console’dan ilgili sayfaların son 28 günlük özetini kişisel bilgi içermeden paylaşın." },
    ],
    relatedService: { href: "/services/web-development", label: "Kurumsal web sitesi ve SEO kapsamını inceleyin" },
  },
  en: {
    slug: "seo-geo-service-proposal-guide",
    category: "SEO and GEO",
    title: "What should an SEO and GEO proposal include?",
    excerpt: "Compare agency proposals using examples from a jewellery shop and an excavation contractor. See how to check the work and measure qualified enquiries.",
    seo: {
      title: "SEO and GEO Services | Proposal Checklist",
      description: "Compare SEO and GEO proposals with examples of technical fixes, AI search citations, project costs and qualified lead reporting.",
      keywords: ["SEO and GEO services", "technical SEO audit", "AI search visibility", "SEO proposal"],
    },
    readingTime: "3 min",
    sections: [
      {
        heading: "What question brings a customer to your site?",
        paragraphs: [
          "Search engine optimisation helps people find a page that meets their needs. Generative engine optimisation, or GEO, focuses on making the information on that page easy for AI systems to interpret and cite accurately. Start both with a question your customers already ask.",
          "Someone choosing wedding bands in Van might want to know where to try on a specific design. The catalogue we built for İnci Kuyumculuk connects product references with shop contact details and directions. That gives you a practical acceptance test. On a phone, can a customer open the design, find its reference and contact the store?",
        ],
      },
      {
        heading: "What should you receive after a technical audit?",
        paragraphs: [
          "Ask the agency to demonstrate a problem on one URL, name the person responsible for the fix and define how to verify it. If an English service page declares the Turkish version as its canonical URL, check both pages and their language links together.",
          "Separate diagnosis from implementation in the proposal. A spreadsheet of redirects is one deliverable. Deploying those redirects is another. Open an old link and check that it leads to the right service in the intended language.",
        ],
        bullets: ["Affected address and current behaviour", "Proposed fix and owner", "Release date and live test result"],
      },
      {
        heading: "How do you check an AI visibility claim?",
        paragraphs: [
          "For Salihoğulları Hafriyat we separated service descriptions from fleet information. For a similar business, try asking what details a contractor needs to quote for moving heavy machinery. Check the answer against the cited page. A vehicle listing alone cannot establish availability on a particular date.",
          "Record the product, language, date, exact question and cited URL each time you repeat the check. Count brand mentions, links and customer enquiries separately. A single screenshot tells you very little about how consistently a business appears.",
        ],
      },
      {
        heading: "How do you compare setup costs and monthly fees?",
        paragraphs: [
          "Use the same period and deliverables for both quotes. For example, a $600 audit and implementation fee plus $200 per month for monitoring would cost $1,200 over three months. These are illustrative figures, not Adakan Software rates. Check whether writing, translation and developer time are included.",
          "Separate branded searches from service queries. Eight clicks from 200 impressions gives a 4% click-through rate. Twelve clicks from 400 impressions gives 3%. The second period brought more clicks at a lower rate. Compare qualified enquiries to judge which period delivered greater value.",
        ],
      },
    ],
    faqs: [
      { question: "Does Google require llms.txt for AI search?", answer: "No. Google says it does not use this file for generative search. Check that the relevant page can be crawled and that customers can read the answer on the page." },
      { question: "Do we need a new website for SEO?", answer: "If your current system lets you edit content, page addresses, language links and redirects, start with affected pages. Compare the cost of removing technical limitations with the cost of a rebuild." },
      { question: "What should we bring to a first meeting?", answer: "Share your site address, two priority services and three questions from customers. If available, include a 28-day Search Console summary for relevant pages without personal data." },
    ],
    relatedService: { href: "/services/web-development", label: "Explore corporate website development and SEO scope" },
  },
} satisfies Record<Locale, Omit<BlogPost, "key" | "publishedAt" | "modifiedAt">>
