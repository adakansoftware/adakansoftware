import { createHash, hkdfSync, randomBytes, randomUUID } from "node:crypto"
import { Secret, TOTP } from "otpauth"
import { createContactDataProtector, isEncryptedContactValue } from "./server/contact-data-protection.ts"

type Query = (sql: string, params: unknown[]) => Promise<Record<string, unknown>[]>
type Factor = { id: string; seed: string }
const hash = (value: string) => createHash("sha256").update(value).digest("hex")

function protector() {
  const key = Buffer.from(process.env.CONTACT_DATA_ENCRYPTION_KEY ?? "", "base64url")
  if (key.length !== 32) throw new Error("Admin authenticator storage unavailable")
  const derived = hkdfSync("sha256", key, "", "adakan/admin-totp/v1", 32)
  return createContactDataProtector(Buffer.from(derived).toString("base64url"))
}

function authenticator(email: string, seed: string) {
  return new TOTP({
    issuer: "Adakan Software",
    label: email,
    algorithm: "SHA1",
    digits: 6,
    period: 30,
    secret: Secret.fromBase32(seed),
  })
}

function step(seed: string, token: string, now: number) {
  if (!/^\d{6}$/.test(token)) return null
  const delta = authenticator("admin", seed).validate({ token, timestamp: now, window: 1 })
  return delta === null ? null : Math.floor(now / 30000) + delta
}

export async function beginEnrollment(email: string, session: string, now: number) {
  const seed = new Secret({ size: 20 }).base32
  const recovery = Array.from({ length: 8 }, () => randomBytes(12).toString("hex"))
  const enrollment = await protector().encrypt(
    JSON.stringify({
      session: hash(session),
      email,
      seed,
      expires: now + 600000,
      hashes: recovery.map(hash),
    }),
  )
  return { uri: authenticator(email, seed).toString(), enrollment, recovery }
}

export function adminFactors(query: Query) {
  return {
    async current(): Promise<Factor | null> {
      const [row] = await query("select factor_id, encrypted_seed from admin_totp where singleton", [])
      if (!row) return null
      if (typeof row.factor_id !== "string" || typeof row.encrypted_seed !== "string")
        throw new Error("Invalid factor")
      return { id: row.factor_id, seed: row.encrypted_seed }
    },

    async activate(email: string, session: string, enrollment: string, code: string, now: number) {
      if (!isEncryptedContactValue(enrollment)) return false
      const box = protector()
      let data
      try {
        data = JSON.parse(await box.decrypt(enrollment))
      } catch {
        return false
      }
      if (data?.session !== hash(session) || data.email !== email || !(data.expires > now)) return false
      const counter = step(data.seed, code, now)
      if (counter === null) return false
      const rows = await query(
        "insert into admin_totp (factor_id, encrypted_seed, last_step, recovery_hashes) values ($1, $2, $3, $4::text[]) on conflict (singleton) do nothing returning factor_id",
        [randomUUID(), await box.encrypt(data.seed), counter, data.hashes],
      )
      return rows.length === 1
    },

    async consume(factor: Factor, code: string, now: number) {
      if (/^[a-f0-9]{24}$/i.test(code)) {
        const rows = await query(
          "update admin_totp set recovery_hashes = array_remove(recovery_hashes, $2) where factor_id = $1 and $2 = any(recovery_hashes) returning factor_id",
          [factor.id, hash(code.toLowerCase())],
        )
        return rows.length === 1
      }
      if (!isEncryptedContactValue(factor.seed)) return false
      const counter = step(await protector().decrypt(factor.seed), code, now)
      if (counter === null) return false
      // Concurrent requests must not be able to spend the same time step twice.
      const rows = await query(
        "update admin_totp set last_step = $2 where factor_id = $1 and last_step < $2 returning factor_id",
        [factor.id, counter],
      )
      return rows.length === 1
    },
  }
}
