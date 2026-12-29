import { createHash, randomBytes } from "node:crypto"
import { createRemoteJWKSet, jwtVerify, SignJWT, type JWTVerifyGetKey } from "jose"

const keys = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"))
export const flowCookie = "__Host-adakan_google"
export const googleOptions = { secure: true, httpOnly: true, sameSite: "strict", path: "/", maxAge: 600 } as const
export const randomValue = () => randomBytes(32).toString("base64url")
export const digest = (value: string) => createHash("sha256").update(value).digest("base64url")

export function googleConfig() {
  const id = process.env.GOOGLE_CLIENT_ID
  const secret = process.env.GOOGLE_CLIENT_SECRET
  const email = process.env.ADMIN_EMAIL
  const signing = process.env.ADMIN_SESSION_SECRET
  if (!id || !secret || !email || !signing || signing.length < 32) throw new Error("Google configuration unavailable")
  return { id, secret, email, key: new TextEncoder().encode(signing) }
}

export async function verifyIdentity(token: string, nonce: string, resolver: JWTVerifyGetKey = keys) {
  const { id, email } = googleConfig()
  const { payload } = await jwtVerify(token, resolver, {
    issuer: ["https://accounts.google.com", "accounts.google.com"], audience: id,
    algorithms: ["RS256"], requiredClaims: ["exp", "iat", "sub"], maxTokenAge: "5m", clockTolerance: 10,
  })
  return Boolean(payload.sub && payload.nonce === nonce && payload.email_verified === true &&
    payload.email === email && payload.aud === id && (!payload.azp || payload.azp === id))
}

export async function ticket(purpose: "flow" | "login" | "setup", binding: string) {
  const { email, key } = googleConfig()
  return new SignJWT({ binding }).setProtectedHeader({ alg: "HS256" }).setSubject(email)
    .setIssuer("adakan-google").setAudience(purpose).setIssuedAt().setExpirationTime("10m").sign(key)
}

export async function readTicket(value: string, purpose: "flow" | "login" | "setup") {
  const { email, key } = googleConfig()
  const { payload } = await jwtVerify(value, key, { algorithms: ["HS256"], issuer: "adakan-google",
    audience: purpose, subject: email, requiredClaims: ["exp"] })
  if (typeof payload.binding !== "string" || !payload.binding) throw new Error("Invalid Google ticket")
  return payload.binding
}
