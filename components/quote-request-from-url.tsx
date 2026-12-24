"use client"

import { useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { getQuoteOption } from "@/lib/quote-options"

export function QuoteRequestFromUrl({ onChange }: { onChange: (value: string) => void }) {
  const params = useSearchParams()
  const id = params.get("package")
  useEffect(() => { onChange(getQuoteOption(id, "tr")?.id ?? "") }, [id, onChange])
  return null
}
