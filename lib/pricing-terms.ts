export const pricingTerms = {
  tr: {
    title: "Teklif ve teslim koşulları",
    items: [
      { question: "Başlangıç fiyatı hangi işi kapsar?", answer: "Kartta belirtilen sayfa, dil, konsept ve işlev sınırları içindeki çalışmayı kapsar. Özel çizim, ek sayfa, yeni konsept veya entegrasyon gibi talepler ayrıca fiyatlanır. Vergiler ve dış hizmet giderleri dahil nihai toplam, işe başlamadan önce yazılı teklifte belirtilir." },
      { question: "Revizyon ve teslim takvimi nasıl belirlenir?", answer: "Bir revizyon turu, seçilen tasarım için tek seferde iletilen toplu geri bildirimdir. Yeni konsept, yeni sayfa veya yeni işlev kapsam değişikliğidir. Teslim takvimi; brief, içerikler ve başlangıç ödemesi netleşince yazılı olarak belirlenir. Müşteri onayı ve eksik içerik bekleme süreleri takvimi etkiler." },
      { question: "Web sitesinde sayfa ve panel kapsamı nedir?", answer: "Sayfa sınırı ilk kurulumdaki içerik sayfalarını kapsar; blog liste ve detay şablonu Profesyonel ve Premium paketlerde ayrıca dahildir. Premium, aynı en fazla 10 sayfanın iki dilde hazırlanmasını kapsar. Panel, listelenen metin, görsel ve blog alanlarını yönetir; serbest sayfa tasarım aracı, CRM veya ERP değildir. Metin yazımı, çeviri, e-ticaret ve ödeme sistemi ayrıca teklif edilir." },
      { question: "Aylık bakım nasıl fiyatlanır?", answer: "Bakım isteğe bağlı ve proje bedelinden ayrıdır. Mevcut altyapı incelendikten sonra aylık çalışma saati, güncelleme ve yedekleme kapsamı, saklama süresi, destek saatleri ve ilk yanıt süresi yazılı teklifte belirlenir. Barındırma ve ücretli servis giderleri ayrı gösterilir. Yeni özellikler, yeniden tasarım ve ek entegrasyonlar bakım kapsamında değildir." },
    ],
  },
  en: {
    title: "Quote and delivery terms",
    items: [
      { question: "What does the starting price cover?", answer: "Work within the page, language, concept and feature limits on the package card. Custom illustration, extra pages, new concepts and integrations are priced separately. The final total, including taxes and external service costs, is set out in writing before work begins." },
      { question: "How are revisions and delivery dates agreed?", answer: "One revision round is one consolidated set of feedback on the selected design. A new concept, page or feature changes the scope. The delivery schedule is agreed in writing once the brief, content and initial payment are confirmed. Waiting for client approval or missing content affects that schedule." },
      { question: "What do page and admin limits cover?", answer: "Page limits cover the initial content pages; Professional and Premium also include blog listing and detail templates. Premium covers two language versions of the same set of up to 10 pages. The panel manages the listed text, image and blog fields; it is not a free-form page builder, CRM or ERP. Copywriting, translation, e-commerce and payment systems require separate quotes." },
      { question: "How is monthly maintenance priced?", answer: "Maintenance is optional and separate from the project fee. After reviewing the infrastructure, the quote defines monthly work hours, updates, backup scope and retention, support hours and initial response time. Hosting and paid services are itemised separately. New features, redesigns and additional integrations are excluded." },
    ],
  },
} as const
