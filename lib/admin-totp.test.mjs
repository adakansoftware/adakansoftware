import assert from "node:assert/strict"
import { randomBytes } from "node:crypto"
import { env } from "node:process"
import test from "node:test"
import { URI } from "otpauth"
import { adminFactors, beginEnrollment } from "./admin-totp.ts"

test("authenticator setup binds the verified code to the account, session and deadline", async t => {
  const previous = env.CONTACT_DATA_ENCRYPTION_KEY
  env.CONTACT_DATA_ENCRYPTION_KEY = randomBytes(32).toString("base64url")
  t.after(() => {
    if (previous === undefined) delete env.CONTACT_DATA_ENCRYPTION_KEY
    else env.CONTACT_DATA_ENCRYPTION_KEY = previous
  })
  const email = "admin@example.org"
  const now = 1800000000000
  const setup = await beginEnrollment(email, "session", now)
  const app = URI.parse(setup.uri)
  assert.equal(app.issuer, "Adakan Software")
  assert.equal(app.digits, 6)
  assert.equal(app.period, 30)
  assert.equal(new Set(setup.recovery).size, 8)
  const otp = app.generate({ timestamp: now })
  let writes = 0
  const store = adminFactors(async (_sql, params) => {
    writes++
    assert.ok(!JSON.stringify(params).includes(app.secret.base32))
    assert.ok(!JSON.stringify(params).includes(setup.recovery[0]))
    return [{}]
  })
  for (const [user, session, ticket, code, time] of [
    [email, "other", setup.enrollment, otp, now],
    ["other@example.org", "session", setup.enrollment, otp, now],
    [email, "session", setup.enrollment, "invalid", now],
    [email, "session", setup.enrollment, otp, now + 90000],
    [email, "session", setup.enrollment, app.generate({ timestamp: now + 600000 }), now + 600000],
    [email, "session", "invalid", otp, now],
  ]) assert.equal(await store.activate(user, session, ticket, code, time), false)
  assert.equal(writes, 0)
  assert.equal(await store.activate(email, "session", setup.enrollment, otp, now), true)
  assert.equal(writes, 1)
})
