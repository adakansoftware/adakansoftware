"use client"

import { FormEvent, useEffect, useState } from "react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"

export default function AdminLoginPage() {
  const router = useRouter()
  const [code, setCode] = useState("")
  const [second, setSecond] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get("google") === "error") setError("Google hesabı doğrulanamadı. Yönetici hesabınızla tekrar deneyin.")
    if (params.has("activated")) setError("Google Authenticator etkin. Google ile tekrar giriş yapın.")
    if (params.get("google") === "ok") {
      window.history.replaceState(null, "", "/admin/login")
      void finish("")
    } else {
      void fetch("/api/admin/session", { cache: "no-store" }).then(res => {
        if (res.ok) router.replace("/admin")
      }).catch(() => setError("Bağlantınızı kontrol edin."))
    }
  }, [router])

  async function finish(token: string) {
    setBusy(true)
    setError("")
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: token }),
      })
      if (res.ok) return window.location.replace("/admin")
      if (res.status === 429) return setError("Deneme sınırına ulaştınız. Daha sonra tekrar deneyin.")
      if (res.status !== 401) throw new Error()
      const result = await res.json()
      setSecond(!result.restart)
      setCode("")
      if (!result.requiresCode) setError(result.restart ? "Google ile yeniden giriş yapın." : "Doğrulama kodunu kontrol edin.")
    } catch {
      setError("Giriş hizmetine ulaşılamadı. Tekrar deneyin.")
    } finally {
      setBusy(false)
    }
  }

  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    if (second) void finish(code)
    else window.location.assign("/api/admin/google?start=1")
  }

  return (
    <main className="grid min-h-screen place-items-center px-5">
      <form onSubmit={signIn} className="w-full max-w-md rounded-2xl border border-border/50 bg-card/25 p-7">
        <p className="section-kicker">Adakan Software</p>
        <h1 className="mt-4 text-3xl font-bold">Yönetim girişi</h1>
        {second && (
          <label className="mt-4 block text-sm font-medium">
            Google Authenticator veya kurtarma kodu
            <input
              required
              autoComplete="one-time-code"
              spellCheck={false}
              maxLength={24}
              className="mt-2 h-11 w-full rounded-md border bg-background/50 px-3"
              value={code}
              onChange={(event) => setCode(event.target.value)}
            />
          </label>
        )}
        {error && (
          <p className="mt-4 text-sm text-destructive" aria-live="polite">
            {error}
          </p>
        )}
        <Button className="mt-6 w-full" type="submit" disabled={busy}>
          {busy ? "Doğrulanıyor…" : second ? "Kodu doğrula" : "Google ile giriş yap"}
        </Button>
      </form>
    </main>
  )
}
