import type { BlogPost } from "./blog-posts"
import type { Locale } from "./i18n"

type Guide = Record<Locale, Omit<BlogPost, "key" | "publishedAt" | "modifiedAt">>

export const sectorGuides = {
  "jewelry-guide": {
    tr: {
      slug: "kuyumcu-web-sitesi-ve-urun-katalogu",
      category: "Kuyumculuk",
      title: "Kuyumcu web sitesi nasıl olmalı?",
      excerpt: "İnci Kuyumculuk örneğiyle ürün kodu, koleksiyon sayfaları ve mağaza iletişimini planlayın. Katalog ile çevrim içi satış arasında nasıl seçim yapacağınızı görün.",
      seo: {
        title: "Kuyumcu web sitesi nasıl olmalı?",
        description: "İnci Kuyumculuk örneğiyle ürün kodu, koleksiyon sayfaları ve mağaza iletişimini planlayın. Katalog ile çevrim içi satış arasında nasıl seçim yapacağınızı görün.",
        keywords: [
          "kuyumcu web sitesi",
          "takı kataloğu",
          "Van kuyumcu web tasarımı"
        ]
      },
      readingTime: "3 dk",
      sections: [
        {
          heading: "Müşteri telefonda hangi parçayı soruyor?",
          paragraphs: [
            "Bir müşteri vitrindeki bileziğin ekran görüntüsünü gönderiyor. Fotoğrafta birbirine benzeyen üç model var. Tezgahtaki görevli hangi parçanın sorulduğunu anlamak için başka bir fotoğraf istiyor. Bir kuyumcu sitesini planlarken bu konuşmanın hangi noktada uzadığını bulmak iyi bir başlangıç.",
            "Van’daki İnci Kuyumculuk için hazırladığımız sitede ürün referansı, ziyaretçi ile mağazanın aynı parçadan söz etmesini sağlıyor. Benzer bir proje için önce en çok karıştırılan iki modeli seçin. Her birinin tek başına paylaşılabilen bir adresi ve fotoğrafın yanında kolayca okunabilen bir kodu olsun."
          ]
        },
        {
          heading: "Katalog mu, çevrim içi satış mı?",
          paragraphs: [
            "Fiyatı ve bulunabilirliği mağaza çalışanı teyit ediyor, müşteri son kararı ürünü deneyerek veriyorsa ilk sürümde bir katalog yeterli olabilir. Siparişi sitede tamamlamak istiyorsanız birden fazla müşteri aynı parçayı seçtiğinde ne olacağını da tarif edin.",
            "Örneğin vitrindeki son yüzük mağazada satıldı. İnternette hâlâ sipariş alınabiliyorsa sorun ürün kartının tasarımından önce stok akışındadır. Satışı kimin kaydettiğini, ürünün ne zaman siparişe kapandığını ve iade geldiğinde tekrar nasıl açıldığını teklif kapsamına yazın."
          ]
        },
        {
          heading: "Bir modelin farklı ölçülerini ayırın",
          paragraphs: [
            "Aynı yüzüğün iki ölçüsü için iki farklı fotoğraf çekmeniz gerekmeyebilir. Ancak mağazada yalnızca bir ölçü varsa ziyaretçinin hangi ölçüyü sorduğunu bilmeniz gerekir. Model kodu ile seçilen ölçüyü birlikte taşıyan bir mesaj, bu ayrımı korur. Kişiye göre hazırlanan ürünlerde hazır stok ile sipariş üzerine üretimi ayrı belirtin."
          ]
        },
        {
          heading: "Teslimden önce mağazada deneyin",
          paragraphs: [
            "Bir çalışandan telefonda belirli bir koleksiyonu açmasını, bir parçayı seçmesini ve ürün bağlantısını başka bir çalışana göndermesini isteyin. İkinci kişi hesabına giriş yapmadan aynı modeli bulabiliyor mu? Ardından geçici olarak vitrinden kaldırılan bir ürünün eski bağlantısını deneyin. Ziyaretçinin buradan ilgili koleksiyona veya mağazaya ulaşabildiğini kontrol edin."
          ]
        }
      ],
      faqs: [
        {
          question: "Teklif için kaç ürün örneği hazırlamalıyım?",
          answer: "Bir tekil parça, ölçü seçenekli bir model ve sipariş üzerine hazırlanan bir ürünle başlayın. Toplam ürün sayısını ve fotoğrafları kimin yükleyeceğini de belirtin."
        },
        {
          question: "Altın fiyatı ile takı fiyatı aynı bilgi mi?",
          answer: "Hayır. Piyasa verisini ayrı gösterin. Parçaya özel satış bedelini mağazanın teyit ettiği ürün bilgisiyle ilişkilendirin."
        },
        {
          question: "Ürün satılınca sayfa kaldırılmalı mı?",
          answer: "Model tekrar gelecekse durumunu güncelleyin. Kalıcı olarak kaldırılmışsa aynı ihtiyacı karşılayan bir alternatif olup olmadığını değerlendirin."
        }
      ],
      relatedService: {
        href: "/services/web-development",
        label: "Kuyumcu web sitesi için kapsamı görüşün"
      }
    },
    en: {
      slug: "jewellery-website-catalogue-guide",
      category: "Jewellery",
      title: "Planning a jewellery website and catalogue",
      excerpt: "Use the İnci Kuyumculuk project in Van to plan product references, collection pages and shop enquiries, then decide whether you need online checkout.",
      seo: {
        title: "Planning a jewellery website and catalogue",
        description: "Use the İnci Kuyumculuk project in Van to plan product references, collection pages and shop enquiries, then decide whether you need online checkout.",
        keywords: [
          "jewellery website",
          "jewellery catalogue",
          "product references"
        ]
      },
      readingTime: "3 min",
      sections: [
        {
          heading: "Which bracelet does the customer mean?",
          paragraphs: [
            "A customer sends a screenshot of a display containing three similar bracelets. The sales assistant has to ask for another photo before checking availability. Start your website brief with a real exchange like this. It tells you what information is missing when a visitor contacts the shop.",
            "For İnci Kuyumculuk in Van, the product reference gives visitors and staff a shared way to identify a piece. Try the same approach with two of your most easily confused designs. Give each one a shareable page and put a readable reference beside the photograph."
          ]
        },
        {
          heading: "Choose between enquiries and checkout",
          paragraphs: [
            "A catalogue may be enough if staff confirm the price and availability and customers try pieces on before deciding. If you want visitors to pay online, define what happens when two customers choose the last item at the same time.",
            "Imagine that the final ring in a display sells at the counter while someone has it in an online basket. Who records the sale? When does the website stop accepting orders? Who makes the ring available again after a return? Include the answers in the brief so that competing proposals cover the same work."
          ]
        },
        {
          heading: "Keep sizes attached to the design",
          paragraphs: [
            "Two sizes of one ring may share a photograph, yet the shop might have only one size available. Include the model reference and the selected size in any enquiry. A member of staff should be able to distinguish a piece ready to collect from one that must be made to order without asking the shopper to repeat a selection."
          ]
        },
        {
          heading: "Run a handover test at the counter",
          paragraphs: [
            "Ask one employee to open a collection on a phone, choose a piece and send its link to a colleague. Can the second employee identify the exact design without signing in? Repeat the exercise with an old link to an item that has temporarily left the display.",
            "Check what the recipient can do next. A route back to the collection and a way to contact the shop give them a useful next step. Record any detail the recipient needed to ask for and add it to the product brief."
          ]
        }
      ],
      faqs: [
        {
          question: "What should I send for an estimate?",
          answer: "Include a unique piece, one design with sizes and a made-to-order example. Mention the total number of items and who will upload the photographs."
        },
        {
          question: "Is the market gold price the retail price?",
          answer: "No. Keep market information separate from the price the shop confirms for an individual piece."
        },
        {
          question: "Should a sold item disappear?",
          answer: "Keep the availability accurate for designs that may return. For a discontinued design, check whether an equivalent item exists before redirecting visitors."
        }
      ],
      relatedService: {
        href: "/services/web-development",
        label: "Plan a jewellery website"
      }
    }
  },
  "excavation-guide": {
    tr: {
      slug: "hafriyat-firmasi-web-sitesi",
      category: "İnşaat",
      title: "Hafriyat firması web sitesinde teklif süreci",
      excerpt: "Z Grup ve Salihoğulları örnekleriyle hizmet sayfası, makine filosu ve saha bilgilerini müşterinin teklif isteyebileceği bir akışta birleştirin.",
      seo: {
        title: "Hafriyat firması web sitesinde teklif süreci",
        description: "Z Grup ve Salihoğulları örnekleriyle hizmet sayfası, makine filosu ve saha bilgilerini müşterinin teklif isteyebileceği bir akışta birleştirin.",
        keywords: [
          "hafriyat firması web sitesi",
          "inşaat web tasarımı",
          "makine filosu"
        ]
      },
      readingTime: "3 dk",
      sections: [
        {
          heading: "Aynı işe iki farklı giriş",
          paragraphs: [
            "Bir müteahhit hangi makineyi aradığını biliyor. Bir arsa sahibi ise yalnızca temel kazısı yapılacağını ve çıkan malzemenin taşınması gerektiğini biliyor. İkisini de makine listesinden seçim yapmaya zorlayan bir teklif formu, ikinci müşterinin cevaplayamayacağı bir soruyla başlar.",
            "Z Grup İnşaat sitesinde hizmetlerden ilerlemeyi, Salihoğulları Hafriyat sitesinde ise filoyu doğrudan incelemeyi deneyin. Kendi sitenizi planlarken ziyaretçinin bu iki yoldan da ilgili ekibe nasıl ulaşacağını çizerek başlayabilirsiniz."
          ]
        },
        {
          heading: "Hizmet sayfasında sınırı tarif edin",
          paragraphs: [
            "Temel kazısı için gelen müşteri, çıkan malzemeyi kimin taşıyacağını merak edebilir. Kazı, yükleme ve nakliyatın hangilerinin birlikte sunulabildiğini açıklayın. Bir hizmet başka bir ekip tarafından planlanıyorsa görüşmede bunun nasıl netleşeceğini belirtin.",
            "Referans seçerken aynı sektörden iki farklı işi yan yana getirin. Birinde yalnızca kazı, diğerinde kazı ve nakliyat yapılmışsa bu ayrımı fotoğrafın yanında anlatın. Ziyaretçi benzer bir işin kendi projesinden nerede ayrıldığını görsün."
          ]
        },
        {
          heading: "Filoyu teklif talebine bağlayın",
          paragraphs: [
            "Bir damperli kamyonu inceleyen kişi iletişim bağlantısına bastığında araç adını tekrar yazmak zorunda kalıyor mu? Araç sayfasından başlayan mesajın içine sayfa bağlantısını eklemek ekibe bağlam kazandırır. Müşterinin araç seçimini sadece ilk tercih olarak kaydedin. Sahaya uygunluk ve müsaitlik firma tarafından ayrıca teyit edilir."
          ]
        },
        {
          heading: "İlk görüşmeyi prova edin",
          paragraphs: [
            "Şu kısa talebi bir ekip arkadaşınıza iletin. “İpekyolu’nda temel kazısı yapılacak, nakliyat da gerekli. Gelecek ay başlamak istiyoruz.” Bu mesajdan sonra sorulacak ilk iki soruyu not edin. Her görüşmede aynı bilgi eksikse formda ona yer açın.",
            "İlçe, iş türü, planlanan tarih ve dönüş yapılacak numara çoğu ilk görüşme için iyi bir başlangıçtır. Yaklaşık hacmi bilmeyen bir müşterinin de talep bırakabildiğini telefondan deneyin. Ardından talebin ekipte kime ulaştığını ve geri arama için hangi bilgilerin göründüğünü kontrol edin."
          ]
        }
      ],
      faqs: [
        {
          question: "Filodaki her araç için ayrı sayfa gerekir mi?",
          answer: "Aynı işi yapan araçlar ortak bir sayfada gösterilebilir. Seçim için gerekli bilgiler farklıysa ayrı sayfa faydalı olur."
        },
        {
          question: "Metreküp bilgisi zorunlu olmalı mı?",
          answer: "Ön görüşme talebinde bilinmeyen miktarı boş bırakmaya izin verin. Kesin ölçü gerektiren teklifleri ayrı değerlendirin."
        },
        {
          question: "Hangi referans fotoğrafları daha açıklayıcıdır?",
          answer: "İzinli saha fotoğraflarına işin kapsamı ve teslim edilen aşamayı ekleyin. Müşteri kendi ihtiyacıyla bağlantı kurabilsin."
        }
      ],
      relatedService: {
        href: "/services/web-development",
        label: "Hafriyat sitesi için teklif kapsamını inceleyin"
      }
    },
    en: {
      slug: "excavation-company-website-quote-guide",
      category: "Construction",
      title: "Excavation websites and quote requests",
      excerpt: "See how service pages, equipment listings and project examples help customers describe a job, with examples from Z Grup and Salihoğulları.",
      seo: {
        title: "Excavation websites and quote requests",
        description: "See how service pages, equipment listings and project examples help customers describe a job, with examples from Z Grup and Salihoğulları.",
        keywords: [
          "excavation company website",
          "construction website",
          "fleet catalogue"
        ]
      },
      readingTime: "3 min",
      sections: [
        {
          heading: "Two ways to describe the same job",
          paragraphs: [
            "A contractor knows the machine they want. A landowner knows only that a foundation needs digging and that someone must take the spoil away. A form that starts with a compulsory equipment selector gives the second customer a question they cannot answer.",
            "Try browsing by service on the Z Grup İnşaat site, then start with the fleet on the Salihoğulları Hafriyat site. When you plan your own site, sketch the route from each starting point to a person who can discuss the job."
          ]
        },
        {
          heading: "Spell out the scope of a service",
          paragraphs: [
            "A customer asking about foundation excavation may be wondering who will move the material. Explain which combinations of excavation, loading and haulage you offer. If another team needs to arrange transport, say when that will be confirmed.",
            "Choose two completed jobs that illustrate the difference. If one involved digging alone and the other included haulage, put that information beside the photographs. Visitors can then see where an apparently similar job differs from their own project."
          ]
        },
        {
          heading: "Carry the equipment choice into the enquiry",
          paragraphs: [
            "If someone contacts the company from a tipper truck page, do they need to type the vehicle name again? A link to the page in the initial message gives the team useful context. Treat a vehicle selection as a preference until the company confirms suitability and availability for that site."
          ]
        },
        {
          heading: "Rehearse the first call",
          paragraphs: [
            "Hand a colleague this short enquiry. “We need excavation and spoil removal in İpekyolu next month.” Write down the first two questions they would ask. If the same information is missing from every call, consider adding a field for it.",
            "District, type of work, intended start date and a callback number are useful starting points. Try sending a request from a phone without an estimated volume. Check who receives it, which details are visible and whether the recipient can call back without searching through earlier messages. Repeat the test from the fleet page to see whether the vehicle reference reaches the same person."
          ]
        }
      ],
      faqs: [
        {
          question: "Does every machine need a page?",
          answer: "Group similar vehicles when their use is the same. Separate pages help when the details needed to choose between them differ."
        },
        {
          question: "Should the form require a volume?",
          answer: "Allow an initial enquiry without a quantity. Collect confirmed measurements separately when a detailed quotation requires them."
        },
        {
          question: "What makes a useful project photo?",
          answer: "Use an approved site photograph with a caption identifying the work completed and the stage shown."
        }
      ],
      relatedService: {
        href: "/services/web-development",
        label: "Plan a construction website"
      }
    }
  },
  "restaurant-guide": {
    tr: {
      slug: "restoran-adisyon-sistemi-demo-kontrolu",
      category: "Restoran yazılımı",
      title: "Restoran adisyon sistemi nasıl test edilir?",
      excerpt: "TableFlow pilotundan hareketle masa taşıma, ek sipariş ve bölünmüş ödeme için bir servis provası hazırlayın. Teklif öncesi hangi sonuçları kontrol edeceğinizi görün.",
      seo: {
        title: "Restoran adisyon sistemi nasıl test edilir?",
        description: "TableFlow pilotundan hareketle masa taşıma, ek sipariş ve bölünmüş ödeme için bir servis provası hazırlayın. Teklif öncesi hangi sonuçları kontrol edeceğinizi görün.",
        keywords: [
          "restoran adisyon sistemi",
          "masa takibi",
          "TableFlow"
        ]
      },
      readingTime: "3 dk",
      sections: [
        {
          heading: "Boş bir masayla başlayın",
          paragraphs: [
            "Restoran adisyon sistemi demosunu izlerken kendi menünüzden üç ürün seçin. Örneğin bir çorba 120 TL, bir ana yemek 300 TL ve bir içecek 60 TL olsun. Bu rakamlar yalnızca prova içindir. İki çorba ve bir ana yemek girildiğinde masada 540 TL görünmesini beklersiniz.",
            "Adakan Software’in TableFlow çalışması pilot bir arayüzdür. Buradaki örnekler satın alma öncesi deneyebileceğiniz senaryolardır. Her işlevin pilotta hazır olduğunu varsaymayın. Sunumu yapan ekipten hangi işlemleri çalışan sistemde, hangilerini örnek veriyle gösterdiğini belirtmesini isteyin."
          ]
        },
        {
          heading: "Ek sipariş mutfağa nasıl gider?",
          paragraphs: [
            "İlk siparişin mutfakta görüldüğünü kontrol edin. Şimdi masaya bir içecek ekleyin. Hesap 600 TL olmalı. Mutfağa ilk iki çorba için yeniden hazırlık emri gidip gitmediğine bakın. İçecek ayrı bir istasyona gidiyorsa o ekranı da kontrol edin.",
            "Garson siparişi kaydettiği sırada bağlantının kesildiğini düşünün. Tekrar denediğinde mutfakta kaç satır görüneceğini sorun. Prova ortamında aynı talebin iki kez iletilmesini deneyin. Masanın toplamı doğru görünse bile mutfak iki kez hazırlık yapıyorsa işletme açısından sorun devam eder."
          ]
        },
        {
          heading: "Müşteri başka masaya geçtiğinde",
          paragraphs: [
            "Misafirler içeriden terasa geçsin. Servis ekranında yeni masayı açarak ürünleri, mutfak durumunu ve toplamı karşılaştırın. Eski masa boş görünürken orada açık bir hesap kalmadığından emin olun. Hesabı başka bir garson devralacaksa ilk siparişin kim tarafından açıldığını görebilip göremediğini sorun."
          ]
        },
        {
          heading: "Hesabı iki kişi ödesin",
          paragraphs: [
            "600 TL’lik hesabın önce 240 TL’sini, ardından kalan 360 TL’sini örnek ödeme olarak kaydedin. İlk işlemden sonra masa açık kalmalı ve ödenecek tutar 360 TL görünmeli. Son işlemden sonra aynı masayı yeni bir müşteri için açın. Önceki siparişin yeni hesaba taşınmadığını kontrol edin.",
            "Görüşme sonunda sonuçları üç sütuna ayırın. Bugün çalışanlar, ek geliştirme isteyenler ve kapsam dışında kalanlar. Yazıcı, ödeme cihazı ve mevcut kasa yazılımıyla bağlantıları ayrı ayrı yazın. Bir ekran demosu bu bağlantıların çalıştığını tek başına göstermez."
          ]
        }
      ],
      faqs: [
        {
          question: "Demo için gerçek müşteri bilgisi gerekir mi?",
          answer: "Hayır. Örnek masa numaraları ve kurgu siparişler yeterlidir. Gerçek ödeme başlatmadan test ortamında çalışın."
        },
        {
          question: "Masa değişiminde neye bakılır?",
          answer: "Siparişler yeni masada bir kez görünmeli, eski hesap açık kalmamalı ve mutfak durumu korunmalıdır."
        },
        {
          question: "Kurulum ile bakım nasıl karşılaştırılır?",
          answer: "Cihaz kurulumu, menü aktarımı ve eğitimi bir defalık işlere yazın. Aylık destek saatlerini ve sonradan istenecek değişiklikleri ayrıca sorun."
        }
      ],
      relatedService: {
        href: "/services/software-development",
        label: "Restoran yazılımı kapsamını görüşün"
      }
    },
    en: {
      slug: "restaurant-pos-demo-checklist",
      category: "Restaurant software",
      title: "How to test a restaurant POS during a demo",
      excerpt: "Run a sample shift with a table transfer, a late order and a split bill. Use the TableFlow pilot as a starting point for questions before you buy.",
      seo: {
        title: "How to test a restaurant POS during a demo",
        description: "Run a sample shift with a table transfer, a late order and a split bill. Use the TableFlow pilot as a starting point for questions before you buy.",
        keywords: [
          "restaurant POS",
          "split bill",
          "TableFlow"
        ]
      },
      readingTime: "3 min",
      sections: [
        {
          heading: "Open an empty table",
          paragraphs: [
            "Choose three items from a short test menu. For this exercise a soup costs 120 TRY, a main course costs 300 TRY and a drink costs 60 TRY. Enter two soups and a main course. The open table should now show 540 TRY. Keep the expected total on paper so that anyone watching the demonstration can check it.",
            "TableFlow is a pilot interface from Adakan Software. The following scenarios are acceptance criteria you can try with a supplier. Ask the presenter to distinguish between working features, example screens and work that would need a separate estimate."
          ]
        },
        {
          heading: "Add a drink after the kitchen starts",
          paragraphs: [
            "Confirm that the kitchen has received the initial order. Add one drink and check that the bill increases to 600 TRY. Does the kitchen receive a second instruction to make the soups? If drinks go to a different station, check that screen as well.",
            "Now consider what happens if the connection drops as the waiter saves the order. Ask the presenter to retry the same request in a test environment. The total on the table can look right while a duplicate ticket still leads to extra work in the kitchen."
          ]
        },
        {
          heading: "Move the party to the terrace",
          paragraphs: [
            "Open the destination table and compare the items, their preparation status and the balance. Check that the original table has no open bill left behind. If another waiter takes over, ask whether they can identify who opened the order and which dishes are already being prepared."
          ]
        },
        {
          heading: "Let two guests pay separately",
          paragraphs: [
            "Record a simulated payment of 240 TRY against the 600 TRY bill. The table should remain open with 360 TRY due. Enter the second payment, then open the same table for a new party. Check that no items or balance carry over from the previous guests.",
            "At the end of the session, record what worked, what requires development and what is outside the quote. List printers, payment terminals and your existing till software separately. Seeing the payment screen in a demo does not confirm that it communicates with the devices in your restaurant."
          ]
        }
      ],
      faqs: [
        {
          question: "Do we need real customer details?",
          answer: "No. Use fictional table numbers and sample orders in a test environment without taking real payments."
        },
        {
          question: "What should survive a table transfer?",
          answer: "Each order should appear once at the new table, with its kitchen status and remaining balance intact."
        },
        {
          question: "How can we compare setup and support?",
          answer: "List device setup, menu imports and staff training separately from monthly support hours and future changes."
        }
      ],
      relatedService: {
        href: "/services/software-development",
        label: "Discuss your restaurant software requirements"
      }
    }
  }
} satisfies Record<string, Guide>
