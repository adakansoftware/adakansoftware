"use client"

import { useState } from "react"
import type { Locale } from "@/lib/i18n"

export function HevrenixExample({ locale }: { locale: Locale }) {
  const tr = locale === "tr"
  const [sold, setSold] = useState(8)
  const remaining = 12 - sold
  const low = remaining < 5
  const money = (amount: number) => new Intl.NumberFormat(tr ? "tr-TR" : "en-US", {
    style: "currency", currency: tr ? "TRY" : "USD", maximumFractionDigits: 0,
  }).format(amount)
  const price = tr ? 250 : 10

  return (
    <section id="example" className="shell scroll-mt-24 pb-24" aria-labelledby="example-heading">
      <div className="grid items-center gap-10 rounded-2xl bg-surface p-6 md:grid-cols-2 md:p-12">
        <div>
          <p className="text-sm text-muted-foreground">{tr ? "Örnek senaryo · Mağaza" : "Example · Retail shop"}</p>
          <h2 id="example-heading" className="type-section mt-5 text-balance">
            {tr ? "Ne zaman sipariş vermeli?" : "When should you reorder?"}
          </h2>
          <p className="mt-6 max-w-md leading-7 text-muted-foreground">
            {tr
              ? `Rafta 12 defter var. Bir defterin satış fiyatı ${money(price)}. Stok 5 adedin altına indiğinde ekibinize bir görev açılmasını istiyorsunuz. Satış adedini değiştirip sonucu görün.`
              : `You have 12 notebooks priced at ${money(price)} each. You want a task for your team when fewer than 5 remain. Change the number sold to see when that rule applies.`}
          </p>
        </div>
        <div className="rounded-xl border border-line bg-background p-5 sm:p-8">
          <label htmlFor="sold" className="flex justify-between gap-4 font-medium">
            {tr ? "Satılan defter" : "Notebooks sold"}<span className="tabular-nums">{sold} / 12</span>
          </label>
          <input id="sold" type="range" min={0} max={12} value={sold}
            onChange={event => setSold(event.currentTarget.valueAsNumber)}
            className="my-3 h-11 w-full cursor-pointer accent-foreground" />
          <div aria-live="polite" aria-atomic="true">
            <dl className="grid grid-cols-2 gap-3 border-y border-line py-5">
              {[[tr ? "Satış tutarı" : "Sale total", money(sold * price)],
                [tr ? "Kalan stok" : "In stock", tr ? `${remaining} adet` : `${remaining} left`]].map(([name, value]) => (
                <div key={name}>
                  <dt className="text-sm text-muted-foreground">{name}</dt>
                  <dd className="mt-2 text-xl font-medium tabular-nums sm:text-2xl">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 font-medium">{low ? (tr ? "Kritik stok" : "Low stock") : (tr ? "Stok yeterli" : "Stock above the alert threshold")}</p>
            <p className="mt-1 min-h-14 leading-7 text-muted-foreground">
              {low
                ? (tr ? "Takip görevi açılır. Ekibiniz tedarikçiden yeni defter siparişi isteyebilir." : "A follow-up task prompts your team to order more notebooks from the supplier.")
                : (tr ? "En az 5 defter kaldığı için takip görevi açılmaz." : "At least 5 notebooks remain, so no task is created.")}
            </p>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">{tr ? "Bu örnek satış kaydetmez veya sipariş göndermez." : "This example does not record sales or place orders."}</p>
        </div>
      </div>
    </section>
  )
}
