import Image from "next/image"
import Link from "next/link"
import { withLocale, type Locale } from "@/lib/i18n"
import { quoteHref } from "@/lib/quote-options"
import { PageJsonLd } from "@/components/page-json-ld"
import { HevrenixExample } from "@/components/hevrenix-example"

export function HevrenixPage({ locale }: { locale: Locale }) {
  const tr = locale === "tr"
  const steps = tr ? [
    ["Stokta ne kaldı?", "Ürün koduyla arama yapın, depoya giren ve çıkan miktarları görün. Sık sattığınız ürünler için bir alt sınır belirleyin. Stok bu sınırın altına düştüğünde hangi ürünün azaldığını görün."],
    ["Kimden ne kadar alacağım var?", "Müşterinin hesabında faturaları ve yapılan ödemeleri karşılaştırın. Örneğin 5.000 TL’lik faturanın 3.000 TL’si ödendiyse kalan 2.000 TL’yi ve vadesini takip edin."],
    ["Bugün neyi takip etmeliyim?", "Tekrarlanan işler için bir kural belirleyin. Örneğin bir servis kaydının teslim günü geldiğinde ekibinize hatırlatma oluşturun. Böylece her sabah tüm kayıtları tek tek incelemeniz gerekmez."],
  ] : [
    ["What’s in stock?", "Look up a product by code and review incoming and outgoing quantities. Set a minimum for frequently sold items so you can spot which ones need restocking."],
    ["Who still owes me money?", "Compare invoices and payments in each customer account. If a customer pays $300 toward a $500 invoice, you can track the remaining $200 and its due date."],
    ["What needs attention today?", "Set a rule for routine tasks. For example, remind the service team when a repair is due for pickup so they can follow up without checking every open job each morning."],
  ]
  const contact = withLocale(quoteHref("yazilim", 1), locale)
  return (
    <>
      <PageJsonLd locale={locale} path="/hevrenix" />
      <section className="shell pt-16 pb-20 md:pt-28 md:pb-32">
        <div className="flex items-center gap-4">
          <Image src="/hevrenix.png" alt="" width={56} height={56} unoptimized />
          <span className="text-lg font-semibold tracking-widest">HEVRENIX</span>
        </div>
        <h1 className="type-display mt-10 max-w-5xl text-balance">
          {tr ? "İşletme otomasyonu" : "Business automation"}
        </h1>
        <p className="type-body mt-8 max-w-2xl text-muted-foreground">
          {tr ? "Hevrenix, küçük işletmelerin stok, satış ve ödeme kayıtlarını bir arada tutan bir Adakan Software ürünüdür. Mağazanızda azalan ürünleri, müşterilerinizin kalan borçlarını ve servisinizde teslim edilmeyi bekleyen işleri aynı yerden takip edin." : "Hevrenix by Adakan Software brings inventory, sales and payments together for small businesses. See which products are running low, what customers still owe and which service jobs are due for pickup."}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link className="studio-button" href={contact}>{tr ? "Hevrenix için teklif alın" : "Request a Hevrenix quote"}</Link>
          <a className="studio-link" href="#example">{tr ? "Örnek satış deneyin" : "Try a sample sale"}</a>
        </div>
      </section>
      <HevrenixExample locale={locale} />
      <section className="shell pb-24">
        <div className="grid gap-8 border-t border-line pt-12 md:grid-cols-2">
          <h2 className="type-section text-balance">{tr ? "İlk görüşmede ne konuşacağız?" : "What happens on the first call?"}</h2>
          <div className="max-w-xl">
            <p className="type-body text-muted-foreground">
              {tr ? "Bize en çok zaman alan bir işi anlatın. Örneğin gün sonunda kasa ile satış kayıtlarını nasıl karşılaştırıyorsunuz? Kaç kişinin sistemi kullanacağını ve mevcut kayıtlarınızı nerede tuttuğunuzu paylaşın. Kurulum kapsamını birlikte belirleyelim, kurulum ve aylık bakım bedellerini ayrı ayrı sunalım." : "Tell us about one task that takes up your time, such as matching the till balance to daily sales. Let us know how many people need access and where you keep your records. We’ll agree on the setup and quote separately for implementation and monthly support."}
            </p>
            <Link className="studio-button mt-8" href={contact}>{tr ? "İşletmenizi anlatın" : "Tell us about your business"}</Link>
          </div>
        </div>
      </section>
      <section id="modules" className="shell grid scroll-mt-24 gap-10 pb-24 md:grid-cols-3">
        {steps.map(([title, body], index) => (
          <div key={title} className="border-t border-line pt-6">
            <span className="text-sm text-muted-foreground">0{index + 1}</span>
            <h2 className="mt-6 text-2xl font-medium">{title}</h2>
            <p className="mt-4 leading-7 text-muted-foreground">{body}</p>
          </div>
        ))}
      </section>
    </>
  )
}
