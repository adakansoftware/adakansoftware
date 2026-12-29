"use client"

import { useEffect, useState, type FormEvent } from "react"
import { QRCodeSVG } from "qrcode.react"
import { Button } from "@/components/ui/button"

type Enrollment = { uri: string; recovery: string[]; enrollment: string }

export function AdminAuthenticator() {
  const [account, setAccount] = useState<{ email: string; totpEnabled: boolean }>()
  const [pending, setPending] = useState<Enrollment>()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  useEffect(() => {
    void fetch("/api/admin/session", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error()
        setAccount(await response.json())
      })
      .catch(() => setError("Güvenlik ayarları alınamadı. Sayfayı yenileyin."))
  }, [])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!account || busy) return
    const data = new FormData(event.currentTarget)
    setBusy(true)
    setError("")
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          setup: true,
          email: account.email,
          password: data.get("password"),
          enrollment: pending?.enrollment,
          code: data.get("code") ?? "",
        }),
      })
      if (response.status === 429)
        return setError("Deneme sınırına ulaştınız. Lütfen daha sonra tekrar deneyin.")
      if (response.status === 401)
        return setError("Şifreyi ve kodu kontrol edin. 10 dakika geçtiyse kurulumu yeniden başlatın.")
      if (!response.ok) throw new Error()
      const result = await response.json()
      if (pending && result.ok) {
        setPending(undefined)
        window.location.replace("/admin/login?activated=1")
      } else if (result.enrollment) setPending(result)
      else throw new Error()
    } catch {
      setError("Kurulum doğrulanamadı. Sayfayı yenileyip durumu kontrol edin.")
    } finally {
      setBusy(false)
    }
  }

  if (!account) return <p role="status">{error}</p>
  if (account.totpEnabled) return <p className="mb-6 text-sm">Google Authenticator etkin</p>
  return (
    <details className="mb-6 rounded-xl border p-5">
      <summary className="cursor-pointer font-semibold">Google Authenticator kurulumu</summary>
      <form onSubmit={submit} className="mt-4 grid max-w-lg gap-4 text-sm">
        <label>
          Mevcut yönetici şifreniz
          <input
            className="mt-2 block w-full rounded border bg-transparent p-3"
            name="password"
            type="password"
            required
            autoComplete="current-password"
          />
        </label>
        {pending && (
          <>
            <p>
              Google Authenticator’da + simgesine dokunup QR kodu tarayın. Kurulumu 10 dakika içinde
              tamamlayın.
            </p>
            <QRCodeSVG
              value={pending.uri}
              size={232}
              marginSize={4}
              title="Google Authenticator kurulum kodu"
            />
            <p>
              Bu tek kullanımlık kurtarma kodlarını güvenli bir yerde saklayın. Her biri şifrenizle birlikte
              bir kez kullanılabilir. Tekrar gösterilmezler.
            </p>
            <div className="grid gap-1 font-mono">
              {pending.recovery.map((code) => (
                <span key={code}>{code}</span>
              ))}
            </div>
            <label>
              <input required type="checkbox" /> Kurtarma kodlarını kaydettim.
            </label>
            <label>
              Uygulamadaki 6 haneli kod
              <input
                className="mt-2 block w-full rounded border bg-transparent p-3"
                name="code"
                inputMode="numeric"
                autoComplete="one-time-code"
                required
                pattern="[0-9]{6}"
              />
            </label>
            <p>Etkinleştirme tüm oturumları kapatır. Yeniden girişte bir sonraki kodu kullanın.</p>
            <Button
              type="button"
              variant="outline"
              disabled={busy}
              onClick={() => {
                setPending(undefined)
                setError("")
              }}
            >
              Kurulumu iptal et
            </Button>
          </>
        )}
        {error && <p role="alert">{error}</p>}
        <Button type="submit" disabled={busy}>
          {pending ? "Doğrula ve etkinleştir" : "QR kodu oluştur"}
        </Button>
      </form>
    </details>
  )
}
