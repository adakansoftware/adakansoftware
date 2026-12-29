import process from "node:process"
import assert from "node:assert/strict"
import test from "node:test"
import { generateKeyPair, SignJWT } from "jose"
import { readTicket, ticket, verifyIdentity, randomValue } from "./admin-google.ts"

test("Google requires the verified administrator, correct audience, issuer and nonce", async () => {
  const original = process.env
  process.env = { ...original, GOOGLE_CLIENT_ID: "test-client", GOOGLE_CLIENT_SECRET: randomValue(),
    ADMIN_SESSION_SECRET: randomValue(), ADMIN_EMAIL: "admin@example.test" }
  try {
    const { privateKey, publicKey } = await generateKeyPair("RS256")
    const check = async (changes) => {
      const token = await new SignJWT({ email: process.env.ADMIN_EMAIL, email_verified: true,
        nonce: "test", iss: "https://accounts.google.com", sub: "account", aud: "test-client", ...changes })
        .setProtectedHeader({ alg: "RS256" }).setIssuedAt().setExpirationTime("2m").sign(privateKey)
      return verifyIdentity(token, "test", async () => publicKey)
    }
    assert.equal(await check({}), true)
    for (const change of [{ email_verified: false }, { email: "other@example.test" }, { nonce: "wrong" }]) {
      assert.equal(await check(change), false)
    }
    await assert.rejects(check({ aud: "other" }))
    await assert.rejects(check({ iss: "https://example.test" }))
    const login = await ticket("login", "bound")
    assert.equal(await readTicket(login, "login"), "bound")
    await assert.rejects(readTicket(login, "setup"))
    await assert.rejects(readTicket(login, "flow"))
  } finally {
    process.env = original
  }
})
