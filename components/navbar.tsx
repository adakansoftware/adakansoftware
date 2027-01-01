"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useRef } from "react"
import { Menu } from "lucide-react"
import { getLocaleFromPathname, withLocale, type Locale } from "@/lib/i18n"
import { LocaleLink } from "@/components/locale-link"
import { ThemeToggle } from "@/components/theme-toggle"

export function Navbar({ locale: _locale }: { locale: Locale }) {
  const pathname = usePathname()
  const locale = getLocaleFromPathname(pathname)
  const menu = useRef<HTMLDetailsElement>(null)
  const links = locale === "tr" ? [["Ana Sayfa", "/"], ["Hizmetler", "/services"], ["Projeler", "/projects"], ["Demolar", "/demos"], ["Hevrenix", "/hevrenix"], ["Fiyatlar", "/pricing"], ["Hakkımızda", "/about"], ["Blog", "/blog"]] : [["Home", "/"], ["Services", "/services"], ["Projects", "/projects"], ["Demos", "/demos"], ["Hevrenix", "/hevrenix"], ["Pricing", "/pricing"], ["About", "/about"], ["Blog", "/blog"]]
  const close = () => { if (menu.current) menu.current.open = false }
  const items = links.map(([label, href]) => <Link key={href} href={withLocale(href, locale)} onClick={close} aria-current={pathname === withLocale(href, locale) ? "page" : undefined}>{label}</Link>)
  return <header className="studio-header"><div className="shell studio-nav">
    <Link href={withLocale("/", locale)} className="studio-brand" onClick={close}><Image src="/adakan-logo-v4.png" unoptimized alt="" width={40} height={40} priority /><span>Adakan<span className="studio-brand-secondary"> Software</span></span></Link>
    <nav className="studio-desktop-nav" aria-label={locale === "tr" ? "Ana menü" : "Main navigation"}>{items}</nav>
    <div className="studio-nav-actions"><ThemeToggle locale={locale} /><LocaleLink pathname={pathname} locale={locale} onClick={close} /><Link className="studio-nav-cta" href={withLocale("/contact", locale)} onClick={close}>{locale === "tr" ? "Teklif Al" : "Get a quote"}</Link></div>
    <details ref={menu} className="studio-mobile-menu" onKeyDown={event => { if (event.key === "Escape") { close(); menu.current?.querySelector("summary")?.focus() } }}><summary aria-label={locale === "tr" ? "Menüyü aç veya kapat" : "Toggle menu"}><Menu size={22} /></summary><nav aria-label={locale === "tr" ? "Mobil menü" : "Mobile navigation"}>{items}<Link className="studio-mobile-cta" href={withLocale("/contact", locale)} onClick={close}>{locale === "tr" ? "Teklif Al" : "Get a quote"}</Link></nav></details>
  </div></header>
}
