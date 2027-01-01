import Image from "next/image"
import Link from "next/link"
import { withLocale, type Locale } from "@/lib/i18n"
import { quoteHref } from "@/lib/quote-options"
import { PageJsonLd } from "@/components/page-json-ld"

export function HevrenixPage({ locale }: { locale: Locale }) {
  const tr = locale === "tr"
  const steps = tr ? [
    ["Stok durumunu görün", "Barkodu okutun veya ürün koduyla arayın. Müşteriye fiyat vermeden önce elinizde kaç adet kaldığını kontrol edin."],
    ["Satışı tamamlayın", "Müşteriniz için teklif hazırlayın veya hızlı satış ekranından satışı kaydedin."],
    ["Ödemeyi takip edin", "Faturayı ve müşterinin cari hesabını kontrol edin. Kasa ve banka hareketlerinden tahsilatları izleyin."],
  ] : [
    ["Check stock levels", "Scan a barcode or search by product code. Check how many units are available before quoting a price."],
    ["Complete the sale", "Prepare a customer quote or record a sale from the quick sales screen."],
    ["Track payments", "Review invoices and customer balances. Follow payments through cash and bank transactions."],
  ]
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
          {tr ? "Hevrenix, Adakan Software’in geliştirdiği sade bir işletme otomasyonudur. Stoklarınızı, satışlarınızı ve müşteri ödemelerini tek ekrandan takip edin." : "Hevrenix is a simple business automation tool by Adakan Software. Track inventory, sales and customer payments in one place."}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link className="studio-button" href={withLocale(quoteHref("yazilim", 1), locale)}>{tr ? "Hevrenix için teklif alın" : "Request a Hevrenix quote"}</Link>
          <a className="studio-link" href="#modules">{tr ? "Modülleri inceleyin" : "Explore modules"}</a>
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
