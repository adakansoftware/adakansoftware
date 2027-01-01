import type { BlogPost } from "./blog-posts"
import type { Locale } from "./i18n"

type Guide = Record<Locale, Omit<BlogPost, "key" | "publishedAt" | "modifiedAt">>

export const buyingGuides = {
  "dental-guide": {
    tr: {
      slug: "dis-klinigi-web-sitesi-randevu-sistemi",
      category: "Satın alma rehberi",
      title: "Diş kliniği web sitesi ve online randevu sistemi",
      excerpt: "Bir hasta saat seçtiğinde ne olur? Klinik web sitesi yaptırırken randevu talebini, takvim bağlantısını ve resepsiyonun iş yükünü örneklerle karşılaştırın.",
      seo: {
        title: "Diş kliniği web sitesi ve online randevu sistemi",
        description: "Bir hasta saat seçtiğinde ne olur? Klinik web sitesi yaptırırken randevu talebini, takvim bağlantısını ve resepsiyonun iş yükünü örneklerle karşılaştırın.",
        keywords: [
          "Diş kliniği web sitesi",
          "online randevu sistemi"
        ]
      },
      readingTime: "3 dk okuma",
      sections: [
        {
          heading: "Randevuyu kim kesinleştiriyor?",
          paragraphs: [
            "Bir hasta pazartesi sabahı telefonundan çarşamba günü 14.00 için randevu istedi. Aynı anda resepsiyon telefondaki bir hastaya o saati önerdi. Web sitesinin ne yapması gerektiğini bu örnek üzerinden konuşun. Ekip her talebi arayarak onaylıyorsa formun sonunda “Talebiniz alındı, sizi arayacağız” yazması yeterli olabilir. Hasta doğrudan saat ayırabiliyorsa ekranda gördüğü onayın klinikte kullanılan takvime de yansıması gerekir."
          ]
        },
        {
          heading: "Mobil ekranda ilk deneme",
          paragraphs: [
            "Adakan diş kliniği demosunu telefonunuzdan açın. Kliniği ilk kez arayan biri gibi önce adresi bulun, sonra uygun bir hekim seçmeye çalışın. Formu göndermeden önce hangi bilginin neden istendiğini ve yanıtın hangi kanaldan geleceğini anlayabiliyor musunuz? Denemede yalnızca örnek veriler kullanın. Resepsiyonun geri aramak için ihtiyaç duymadığı ayrıntıları not edin. Her gereksiz alan, ekibin sonradan yönetmek zorunda kalacağı bir kayıt oluşturur."
          ]
        },
        {
          heading: "Takvim bağlantısını nasıl sınarsınız?",
          paragraphs: [
            "Teklif veren ekipten ayrı bir test takviminde iki tarayıcı açmasını isteyin. Aynı saati seçin ve sırayla onaylayın. İlk işlem tamamlandıktan sonra ikinci ziyaretçinin hangi alternatifleri gördüğüne bakın. Ardından resepsiyon ilk kaydı başka bir saate taşısın. Eski saatin yeniden seçilebildiğini ve yeni saate ikinci bir kayıt yapılamadığını kontrol edin. Bağlantı kesilirse ekibin bekleyen işlemi nerede göreceğini de sorun."
          ]
        },
        {
          heading: "Hangisi için bütçe ayırmalısınız?",
          paragraphs: [
            "Önce web sitesi paketlerini inceleyin. Hekim profilleri, ulaşım bilgileri, mobil arama düğmesi ve randevu formu için ayrı teslim ölçütleri yazın. Takvim sağlayıcısına bağlantı, mesaj ücreti ve randevu değişikliklerini yönetecek ekranı ayrıca sorun. Bir haftalık örnek çizelgede kaç talebin geri arama gerektirdiğini sayın. Yalnızca birkaç talep varsa ilk sürümü basit tutabilir, yoğun saatlerdeki çakışmaları ölçtükten sonra entegrasyona karar verebilirsiniz.",
            "Teklifte örnek bir randevunun hangi adımda kesinleştiğini işaretleyin. Bu adımı resepsiyon ve web ekibi aynı şekilde tarif edebilmeli."
          ]
        }
      ],
      faqs: [
        {
          question: "Form gönderildiğinde saat ayrılır mı?",
          answer: "Ancak takvimde kayıt oluşturulup onay dönüyorsa. Geri arama formu yalnızca talebi iletir."
        },
        {
          question: "İki şube aynı takvimi kullanabilir mi?",
          answer: "Hekimin hangi gün hangi şubede olduğunu örnek haftada gösterin. Aynı kişinin iki yerde eşzamanlı seçilemediğini test edin."
        },
        {
          question: "Demo gerçek randevu alıyor mu?",
          answer: "Bu örnek, arayüzü incelemek içindir. Gerçek hasta bilgisi girmeyin."
        }
      ],
      relatedService: {
        href: "/services/web-development",
        label: "Web tasarım hizmetini inceleyin"
      }
    },
    en: {
      slug: "dental-website-appointment-booking",
      category: "Buying guide",
      title: "Dental website design and appointment booking",
      excerpt: "Decide whether your clinic needs a callback form or live bookings. Test calendar conflicts, rescheduling and reception handoffs before requesting a quote.",
      seo: {
        title: "Dental website design and appointment booking",
        description: "Decide whether your clinic needs a callback form or live bookings. Test calendar conflicts, rescheduling and reception handoffs before requesting a quote.",
        keywords: [
          "Dental website design",
          "appointment booking"
        ]
      },
      readingTime: "3 min read",
      sections: [
        {
          heading: "Who confirms the appointment?",
          paragraphs: [
            "A visitor requests Wednesday at 2 pm on a phone. At the same time, reception offers that slot to someone on a call. Ask the team building your website to explain what happens next. If reception confirms each request, the final screen can say that someone will call back. If patients can reserve time immediately, a confirmation on the website should correspond to an entry in the calendar reception actually uses."
          ]
        },
        {
          heading: "Try the journey on a phone",
          paragraphs: [
            "Open the Adakan dental clinic demo on a small screen. Imagine you have never visited the practice. Find the address, look for a practitioner and try to reach the appointment form. Before submitting anything, can you tell which details are needed and how the team will reply? Use fictional information for a walkthrough. Ask reception to mark any field they would never use to return a call. Every extra detail becomes another record the team has to manage."
          ]
        },
        {
          heading: "Run a calendar conflict test",
          paragraphs: [
            "Ask the supplier to open two browser windows against a test calendar. Choose the same time in both and confirm one after the other. Check which alternatives the second visitor sees once the first booking succeeds. Have reception move the first appointment to another day. Verify that the original time becomes available again and that the replacement slot cannot be taken twice. Disconnect the calendar in the test environment and ask where staff can find requests awaiting a response."
          ]
        },
        {
          heading: "Separate the costs",
          paragraphs: [
            "Compare website packages for practitioner profiles, directions, tap to call and the enquiry form. Request separate estimates for connecting the calendar, sending messages and giving staff a way to reschedule. Count how many requests required a callback in a sample week and how often the requested time was already taken. A clinic handling a few requests may start with a form and use those figures to decide when a calendar connection would save enough time."
          ]
        }
      ],
      faqs: [
        {
          question: "Does sending a form reserve a time?",
          answer: "Only if the calendar accepts the booking and returns confirmation. A callback request leaves the time open."
        },
        {
          question: "Can two branches share a calendar?",
          answer: "Map staff to locations for one sample week. Check that a practitioner cannot be booked in two places at once."
        },
        {
          question: "Can I book a real appointment in the demo?",
          answer: "The demo illustrates the interface. Please use fictional details only."
        }
      ],
      relatedService: {
        href: "/services/web-development",
        label: "Explore web design"
      }
    }
  },
  "erp-guide": {
    tr: {
      slug: "kobi-erp-stok-siparis-takibi",
      category: "Satın alma rehberi",
      title: "KOBİ için ERP seçimi ve stok takibi",
      excerpt: "ERP demosunda kısmi teslimat, iptal ve iade işlemlerini 10 ürünle sınayın. Stok aktarımı ve kullanıcı eğitimi için teklif kapsamını netleştirin.",
      seo: {
        title: "KOBİ için ERP seçimi ve stok takibi",
        description: "ERP demosunda kısmi teslimat, iptal ve iade işlemlerini 10 ürünle sınayın. Stok aktarımı ve kullanıcı eğitimi için teklif kapsamını netleştirin.",
        keywords: [
          "KOBİ için ERP seçimi",
          "stok takibi"
        ]
      },
      readingTime: "3 dk okuma",
      sections: [
        {
          heading: "On ürünle başlayın",
          paragraphs: [
            "ERP teklifini değerlendirmek için yüzlerce satırlık ürün listenizi paylaşmanız gerekmez. Tek bir ürün kodu açın ve depoda on adet olduğunu varsayın. Satış ekibi müşteriye altı adet ayırsın. Bu örnekte ürün depodan çıkana kadar fiziksel stok on, başka müşterilere satılabilecek miktar dört olmalı. Önce işletmenizin hangi aşamada ürün ayırdığını yazın. Bazı ekipler sipariş onayını, bazıları ödemenin gelmesini bekler."
          ]
        },
        {
          heading: "Kısmi teslimat ve iptali birlikte deneyin",
          paragraphs: [
            "Depo altı adetlik siparişin dördünü bugün gönderdi. Ekranda fiziksel stok altı, ayrılmış miktar iki ve serbest miktar dört görünmeli. Müşteri kalan iki adetten vazgeçtiğinde depoya yeni mal girişi yapılmaz. Yalnızca ayırma işlemi kalkar ve serbest miktar altıya çıkar. Son olarak gönderilen ürünlerden birini sağlam olarak geri alın. Tekrar satışa uygun olduğu onaylanınca yedi adet satılabilir ürün bekleyin."
          ]
        },
        {
          heading: "Excel aktarımında ilk kontrol",
          paragraphs: [
            "Örnek dosyaya aynı ürünün iki farklı yazımını ve başında sıfır bulunan bir ürün kodunu ekleyin. Yazılımın hangi satırları birleştirdiğini ve hangilerini inceleme için beklettiğini görün. Aynı dosyayı ikinci kez yüklediğinizde toplam miktarın değişip değişmediğini kontrol edin. Hevrenix satış ve stok ekranlarını incelerken de bu senaryodaki üç miktarı hangi alanlardan takip edeceğinizi sorun. Bunlar satın alma öncesi test önerileridir."
          ]
        },
        {
          heading: "İlk sürümü nasıl fiyatlandırırsınız?",
          paragraphs: [
            "Yazılım fiyatlarını karşılaştırırken depo sayısını, kullanıcı rollerini, ürün kartı adedini ve aktarılacak geçmişi aynı tutun. Örneğin ilk aşamada açılış stokları ve açık siparişler taşınabilir. Geçmiş yılları arşivde tutacaksanız eski bir siparişe nasıl ulaşacağınızı deneyin. Birim değişikliği, iade ve sayım farkını kimin onaylayacağını belirleyin. Teslim günü aynı on ürünle denemeyi bu kez kendi depo çalışanınız yapsın.",
            "Sayım sonucu ile sistem arasında fark çıkarsa önce son hareketin saatine bakın. Sayımdan sonra girilen bir teslimatı iki kez düşmediğinizden emin olun."
          ]
        }
      ],
      faqs: [
        {
          question: "ERP için ilk hangi veriler gerekir?",
          answer: "Ürün kodu, birim, depo, sayım tarihi ve açılış miktarıyla başlayın. Ayrılmış miktarı ayrıca belirtin."
        },
        {
          question: "Hasarlı iade satılabilir stoğa girer mi?",
          answer: "Örneğimizde yalnızca kontrolü geçen ürün satışa açılır. Hasarlı ürünü ayrı bir konumda izlemeyi deneyin."
        },
        {
          question: "Tüm geçmişi taşımak şart mı?",
          answer: "Operasyon için gereken kayıtları ve arşivden erişilebilecekleri ayırın. Eski bir iade örneğiyle kararınızı sınayın."
        }
      ],
      relatedService: {
        href: "/services/software-development",
        label: "Özel yazılım hizmetini inceleyin"
      }
    },
    en: {
      slug: "small-business-erp-inventory-test",
      category: "Buying guide",
      title: "Small business ERP and inventory selection",
      excerpt: "Use ten units to test partial deliveries, cancellations and returns in an ERP demo. Compare migration work, training and ongoing support on the same terms.",
      seo: {
        title: "Small business ERP and inventory selection",
        description: "Use ten units to test partial deliveries, cancellations and returns in an ERP demo. Compare migration work, training and ongoing support on the same terms.",
        keywords: [
          "Small business ERP",
          "inventory selection"
        ]
      },
      readingTime: "3 min read",
      sections: [
        {
          heading: "Start with ten units",
          paragraphs: [
            "Use a single product code and a warehouse with ten units on hand. Ask sales to reserve six for a customer. In this example the warehouse should still have ten physical units, while only four are available to sell to someone else. Agree on the point when your own team makes that reservation. Some businesses wait for payment and others reserve stock as soon as the order is accepted. The same screen can be misleading if two teams use different rules."
          ]
        },
        {
          heading: "Ship part of the order and cancel the balance",
          paragraphs: [
            "Dispatch four of the six units today. Expect six on hand, two reserved and four available. The customer then cancels the two outstanding units. No goods arrive at the warehouse. Releasing the reservation simply increases availability to six. Finally, return one of the shipped items in good condition. Once inspection clears it for resale, seven should be available. Ask the operator to trace all seven back to the opening balance and the movements in this test."
          ]
        },
        {
          heading: "Check the spreadsheet import",
          paragraphs: [
            "Include two spellings of one item and a code with a leading zero in a sample file. See which rows are merged and which are held for review. Import the same file again and check whether the total changes. When looking at the Hevrenix sales and inventory screens, ask where you would find the three quantities from this exercise. Treat these steps as purchasing criteria and ask the supplier to demonstrate each one in the proposed release."
          ]
        },
        {
          heading: "Price the first release",
          paragraphs: [
            "When comparing software pricing, hold the number of warehouses, roles, product records and years of history constant. A first migration might include opening balances and open orders. If older transactions stay in an archive, try finding a previous order before you sign off. Decide who can approve returns, unit changes and stock adjustments. At handover, ask a warehouse employee to run the ten unit exercise without instructions from the supplier."
          ]
        }
      ],
      faqs: [
        {
          question: "What belongs in the first import?",
          answer: "Start with a product code, unit, location, count date and opening quantity. List reservations separately."
        },
        {
          question: "Should damaged returns be available for sale?",
          answer: "In this scenario only inspected items return to sale. Test a separate location for damaged goods."
        },
        {
          question: "Do we need every historical order?",
          answer: "Separate daily work from archive access and try processing a return against an older order."
        }
      ],
      relatedService: {
        href: "/services/software-development",
        label: "Explore custom software"
      }
    }
  },
  "crm-guide": {
    tr: {
      slug: "ozel-crm-fiyatlari-teklif-takibi",
      category: "Satın alma rehberi",
      title: "Özel CRM fiyatları ve teklif takibi",
      excerpt: "Özel CRM için teklif alırken satış onaylarını, Excel aktarımını ve aylık giderleri nasıl karşılaştırırsınız? Örnek bir sipariş üzerinden deneyin.",
      seo: {
        title: "Özel CRM fiyatları ve teklif takibi",
        description: "Özel CRM için teklif alırken satış onaylarını, Excel aktarımını ve aylık giderleri nasıl karşılaştırırsınız? Örnek bir sipariş üzerinden deneyin.",
        keywords: [
          "Özel CRM fiyatları",
          "teklif takibi"
        ]
      },
      readingTime: "3 dk okuma",
      sections: [
        {
          heading: "Bir teklif kaç kez el değiştiriyor?",
          paragraphs: [
            "İstanbul’da teklif takibi yapan örnek bir ekip düşünün. Satış temsilcisi müşteriye 100.000 TL tutarında bir iş teklif ediyor. Müşteri yüzde 12 indirim istiyor. Temsilcinin yetkisi yüzde 10 ile sınırlıysa 88.000 TL tutarındaki yeni teklif önce yöneticinin önüne düşmeli. Bu rakamlar örnek satış tutarlarıdır. CRM maliyetini belirleyen sorulardan biri, indirimi kimlerin hangi koşullarda onaylayabildiğidir."
          ]
        },
        {
          heading: "İkinci sürümde hangi tutar geçerli?",
          paragraphs: [
            "Yönetici indirimi onayladıktan sonra müşteri işin bir bölümünü çıkarmak istiyor. Temsilci teklifi değiştirince eski onay yeni tutara taşınacak mı? Örnek kuralımızda kapsam değişikliği yeni bir onay gerektiriyor. Ekipten önceki tutarı, değişikliği yapan kişiyi ve müşteriye son gönderilen belgeyi aynı kayıt üzerinden göstermesini isteyin. Bir satışçı izne çıktığında yerine bakan kişi bu bilgilerle görüşmeye devam edebilmeli."
          ]
        },
        {
          heading: "Excel aktarımını beş satırla sınayın",
          paragraphs: [
            "Örnek tabloda aynı şirketin iki farklı yazımı, ortak santral numarası kullanan iki çalışan ve telefon bilgisi eksik bir müşteri bulunsun. Hangi kayıtların birleştirileceğine kim karar veriyor? Dosya yeniden yüklendiğinde aynı teklifler tekrar açılıyor mu? Taşıma teklifinde veri temizliğini, başarısız satırların raporlanmasını ve deneme aktarımından sonra yapılacak düzeltmeleri ayrı ayrı sorun. Dosyada gerçek müşteri bilgileri kullanmayın."
          ]
        },
        {
          heading: "İlk yılın toplamı nasıl hesaplanır?",
          paragraphs: [
            "CRM için yazılım fiyatlarını karşılaştırırken kurulum, veri aktarımı ve eğitimi bir sütuna yazın. Aylık bakım, barındırma ve kullanıcı başına ücretleri diğer sütunda toplayıp on ikiyle çarpın. Örneğin beş kullanıcıyla başlayıp yedinci ayda sekiz kişiye çıkarsanız ilk yılda 78 kullanıcı ayı oluşur. Lisans hesabını buna göre yapın. Muhasebe bağlantısının yalnızca onaylanmış son tutarı aktardığını teslimden önce örnek teklifle sınayın.",
            "Teklifte kullanıcı ücretinin aktif hesaba mı yoksa satın alınan koltuk sayısına mı bağlı olduğunu sorun. Mevsimlik çalışanlar için bu fark bütçeyi değiştirebilir."
          ]
        }
      ],
      faqs: [
        {
          question: "CRM için sabit fiyat var mı?",
          answer: "Adakan Software kapsamı gördükten sonra teklif verir. Kullanıcı sayısını ve örnek bir onay kuralını paylaşın."
        },
        {
          question: "İlk görüşmeye ne hazırlamalıyım?",
          answer: "Kişisel bilgilerden arındırılmış bir teklif, durum listesi ve onay yetkileri yeterli bir başlangıçtır."
        },
        {
          question: "CRM ne zaman ERP ile bağlanmalı?",
          answer: "Satıştan sonra aynı tutar ve ürünler tekrar giriliyorsa tek bir siparişle aktarım denemesi planlayın."
        }
      ],
      relatedService: {
        href: "/services/web-application-development",
        label: "Web uygulamalarını inceleyin"
      }
    },
    en: {
      slug: "custom-crm-pricing-quote-approvals",
      category: "Buying guide",
      title: "Custom CRM pricing and quote approvals",
      excerpt: "Estimate the first year of a custom CRM. Compare discount approval rules, spreadsheet migration, recurring charges and accounting handoff with a sample quote.",
      seo: {
        title: "Custom CRM pricing and quote approvals",
        description: "Estimate the first year of a custom CRM. Compare discount approval rules, spreadsheet migration, recurring charges and accounting handoff with a sample quote.",
        keywords: [
          "Custom CRM pricing",
          "quote approvals"
        ]
      },
      readingTime: "3 min read",
      sections: [
        {
          heading: "Follow a quote through the team",
          paragraphs: [
            "Consider a team handling quote tracking in Istanbul. A salesperson offers a job for TRY 100,000. The customer requests a twelve percent discount. If the salesperson can approve up to ten percent, the new offer of TRY 88,000 must go to a manager first. These figures illustrate a sale. To estimate the cost of building the CRM, a supplier needs to know how many approval rules apply, who acts on each request and what happens when the manager is away."
          ]
        },
        {
          heading: "Which version has approval?",
          paragraphs: [
            "After the manager accepts the discount, the customer removes part of the work. Should approval carry over to the revised total? In this exercise a change of scope requires a fresh decision. Ask the supplier to show the original amount, the person who made the change and the last document sent to the customer from a single record. A colleague covering for someone on leave should be able to resume the conversation without searching an inbox."
          ]
        },
        {
          heading: "Try a five row import",
          paragraphs: [
            "Prepare fictional entries with two spellings of the same company, two contacts sharing a switchboard number and one customer without a phone number. Who decides which entries belong together? Do the same quotes appear twice if the file is imported again? Ask for separate estimates for cleaning the records, reporting rejected rows and fixing errors after a trial import. Agree on how to reconcile the number and value of open quotes before switching systems."
          ]
        },
        {
          heading: "Calculate the first year",
          paragraphs: [
            "To compare software pricing for a CRM, list setup, migration and training once. Multiply monthly support and hosting by twelve. Add licences using the actual number of users each month. Starting with five users and adding three at the beginning of month seven gives 78 user months in the first year. Check for minimum seat counts before using this figure. Finally, replay the sample sale and confirm that accounting receives only the latest approved amount."
          ]
        }
      ],
      faqs: [
        {
          question: "Is there a fixed fee?",
          answer: "Adakan Software estimates the work after reviewing your scope. Include user numbers and a sample approval rule."
        },
        {
          question: "What should we bring to a first call?",
          answer: "A fictional quote, a list of sales stages and the approval limits for each role are a useful start."
        },
        {
          question: "When should a CRM connect to an ERP?",
          answer: "If staff retype the same totals and items after every sale, try transferring a single approved order first."
        }
      ],
      relatedService: {
        href: "/services/web-application-development",
        label: "Explore web applications"
      }
    }
  }
} satisfies Record<string, Guide>
