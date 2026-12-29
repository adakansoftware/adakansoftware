import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { digest, flowCookie, googleConfig, googleOptions, randomValue, readTicket, ticket, verifyIdentity } from "@/lib/admin-google"

const origin = "https://adakansoftware.com"
const callback = origin + "/api/admin/google"

function redirect(location: string, value = "", start = false) {
  const response = new NextResponse(null, { status: 303, headers: {
    Location: location, "Cache-Control": "no-store", "Referrer-Policy": "no-referrer",
  } })
  response.cookies.set(flowCookie, value, { ...googleOptions, sameSite: start ? "lax" : "strict", maxAge: value ? 600 : 0 })
  return response
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  if (url.origin !== origin || request.method !== "GET") return new Response(null, { status: 403 })
  const failed = () => redirect("/admin/login?google=error")
  try {
    const { id, secret } = googleConfig()
    if (url.search === "?start=1") {
      const verifier = randomValue()
      const params = new URLSearchParams({ client_id: id, redirect_uri: callback, response_type: "code",
        scope: "openid email", prompt: "select_account", state: digest("state:" + verifier),
        nonce: digest("nonce:" + verifier), code_challenge: digest(verifier), code_challenge_method: "S256" })
      return redirect("https://accounts.google.com/o/oauth2/v2/auth?" + params, await ticket("flow", verifier), true)
    }
    const code = url.searchParams.get("code")
    const verifier = await readTicket((await cookies()).get(flowCookie)?.value ?? "", "flow")
    if (!code || url.searchParams.get("state") !== digest("state:" + verifier)) return failed()
    const res = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST", redirect: "error", cache: "no-store",
      body: new URLSearchParams({ client_id: id, client_secret: secret, code, code_verifier: verifier,
        grant_type: "authorization_code", redirect_uri: callback }),
    })
    if (!res.ok) return failed()
    const data = await res.json() as { id_token?: string }
    if (!data.id_token || !await verifyIdentity(data.id_token, digest("nonce:" + verifier))) return failed()
    return redirect("/admin/login?google=ok", await ticket("login", randomValue()))
  } catch {
    return failed()
  }
}
