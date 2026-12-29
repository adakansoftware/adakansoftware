import { Phone } from "lucide-react"
import { whatsAppPhoneNumber } from "@/lib/contact-links"
import type { Locale } from "@/lib/i18n"

export function PhoneLink({ locale }: { locale: Locale }) {
  const digits = whatsAppPhoneNumber.replace(/\D/g, "")
  if (!digits) return null
  const number = "+" + digits.replace(/^(90)(\d{3})(\d{3})(\d{2})(\d{2})$/, "$1 $2 $3 $4 $5")
  return (
    <a
      href={`tel:+${digits}`}
      aria-label={`${locale === "tr" ? "Bizi arayın" : "Call us"} ${number}`}
      className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap font-medium tabular-nums hover:underline underline-offset-4"
    >
      <Phone size={16} aria-hidden="true" />
      {number}
    </a>
  )
}
