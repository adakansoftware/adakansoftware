/* global console, fetch, process, URL */

import assert from "node:assert/strict"

const baseUrl = process.env.SMOKE_BASE_URL ?? "http://127.0.0.1:3101"
const secureFetch = (path, options = {}) => fetch(`${baseUrl}${path}`, {
  ...options,
  headers: {
    "x-forwarded-proto": "https",
    ...options.headers,
  },
})
const response = await secureFetch("/")

assert.equal(response.status, 200)
for (const [header, expected] of [
  ["strict-transport-security", "max-age=63072000; includeSubDomains; preload"],
  ["x-content-type-options", "nosniff"],
  ["x-frame-options", "DENY"],
  ["referrer-policy", "strict-origin-when-cross-origin"],
  ["permissions-policy", "camera=(), microphone=(), geolocation=(), browsing-topics=()"],
  ["cross-origin-opener-policy", "same-origin"],
  ["cross-origin-resource-policy", "same-origin"],
  ["x-dns-prefetch-control", "off"],
  ["x-permitted-cross-domain-policies", "none"],
  ["origin-agent-cluster", "?1"],
]) {
  assert.equal(response.headers.get(header), expected, header)
}

const csp = response.headers.get("content-security-policy") ?? ""
for (const directive of ["frame-ancestors 'none'", "object-src 'none'", "base-uri 'self'", "script-src-attr 'none'", "upgrade-insecure-requests"]) {
  assert.ok(csp.split("; ").includes(directive), directive)
}
const scriptDirective = csp.split("; ").find((directive) => directive.startsWith("script-src ")) ?? ""
const nonce = scriptDirective.match(/'nonce-([^']+)'/)?.[1]
assert.ok(nonce, "script nonce")
assert.ok(scriptDirective.includes("'strict-dynamic'"), "strict-dynamic")
assert.ok(!scriptDirective.includes("'unsafe-inline'"), "script-src excludes unsafe-inline")
assert.ok(!scriptDirective.includes("'unsafe-eval'"), "script-src excludes unsafe-eval")
const imgDirective = csp.split("; ").find((directive) => directive.startsWith("img-src ")) ?? ""
assert.equal(imgDirective, "img-src 'self' https: data: blob:", "HTTPS managed images are allowed without widening script sources")

const html = await response.text()
const scriptTags = [...html.matchAll(/<script\b[^>]*>/gi)].map((match) => match[0])
assert.ok(scriptTags.length > 0, "rendered script tags")
for (const tag of scriptTags) {
  assert.ok(tag.includes(`nonce="${nonce}"`), `matching nonce on ${tag.slice(0, 100)}`)
}

for (const path of ["/.env", "/.well-known/.env", "/%252eenv"]) {
  const sensitivePath = await secureFetch(path)
  assert.equal(sensitivePath.status, 404, path)
  assert.equal(sensitivePath.headers.get("x-content-type-options"), "nosniff", `${path} nosniff`)
  assert.equal(sensitivePath.headers.get("x-frame-options"), "DENY", `${path} frame denial`)
  assert.equal(
    sensitivePath.headers.get("strict-transport-security"),
    "max-age=63072000; includeSubDomains; preload",
    `${path} HSTS`,
  )
}

const staticAssetPath = html.match(/(?:src|href)="(\/_next\/static\/[^"]+)"/)?.[1]
assert.ok(staticAssetPath, "static asset reference on homepage")
const staticAssetResponse = await secureFetch(staticAssetPath)
assert.equal(staticAssetResponse.status, 200, staticAssetPath)
for (const [header, expected] of [
  ["x-content-type-options", "nosniff"],
  ["x-frame-options", "DENY"],
  ["referrer-policy", "strict-origin-when-cross-origin"],
  ["permissions-policy", "camera=(), microphone=(), geolocation=(), browsing-topics=()"],
  ["cross-origin-opener-policy", "same-origin"],
  ["cross-origin-resource-policy", "same-origin"],
  ["x-dns-prefetch-control", "off"],
  ["x-permitted-cross-domain-policies", "none"],
  ["origin-agent-cluster", "?1"],
]) {
  assert.equal(staticAssetResponse.headers.get(header), expected, `${staticAssetPath} ${header}`)
}

const adminRedirect = await secureFetch("/admin", { redirect: "manual" })
assert.equal(adminRedirect.status, 307, "/admin redirect")
assert.equal(new URL(adminRedirect.headers.get("location") ?? "", baseUrl).pathname, "/admin/login", "/admin redirect target")

const healthResponse = await secureFetch("/api/health")
assert.equal(healthResponse.status, 200, "/api/health")
const health = await healthResponse.json()
assert.deepEqual(Object.keys(health).sort(), ["ok", "status"])

const insecureTransport = await secureFetch("/projects?from=security-smoke", {
  headers: { "x-forwarded-proto": "http" },
  redirect: "manual",
})
assert.equal(insecureTransport.status, 308)
const expectedHttpsLocation = new URL("/projects?from=security-smoke", baseUrl)
expectedHttpsLocation.protocol = "https:"
const actualHttpsLocation = new URL(insecureTransport.headers.get("location"))
assert.equal(actualHttpsLocation.protocol, expectedHttpsLocation.protocol)
assert.equal(actualHttpsLocation.pathname, expectedHttpsLocation.pathname)
assert.equal(actualHttpsLocation.search, expectedHttpsLocation.search)

for (const path of ["/api/admin/session", "/api/admin/content", "/api/admin/contact-requests"]) {
  const denied = await secureFetch(path)
  assert.equal(denied.status, 401, path)
  assert.equal(denied.headers.get("cache-control"), "no-store")
}

for (const path of ["/api/admin/login", "/api/admin/logout"]) {
  const denied = await secureFetch(path, {
    method: "POST", headers: { origin: "https://untrusted.invalid", "content-type": "application/json" }, body: "{}",
  })
  assert.equal(denied.status, 403, path)
}

console.log(`Security header checks passed for ${baseUrl}`)
