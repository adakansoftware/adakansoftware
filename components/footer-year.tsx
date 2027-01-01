"use client"

import { useSyncExternalStore } from "react"
import { istanbulYear } from "@/lib/istanbul-year"

function subscribe(refresh: () => void) {
  const timer = window.setInterval(refresh, 60_000)
  document.addEventListener("visibilitychange", refresh)
  return () => {
    window.clearInterval(timer)
    document.removeEventListener("visibilitychange", refresh)
  }
}

export function FooterYear({ initialYear }: { initialYear: string }) {
  return useSyncExternalStore(subscribe, istanbulYear, () => initialYear)
}
