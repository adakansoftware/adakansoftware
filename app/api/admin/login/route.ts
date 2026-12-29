import { cookies } from "next/headers"
import { adminCookie, adminSessionMaxAgeSeconds, cookieName, isAdmin } from "@/lib/admin-auth"
import { adminFactors, beginEnrollment } from "@/lib/admin-totp"
import { getNeonSql } from "@/lib/neon"
import { matchesAdminCredentials } from "@/lib/admin-login-credentials"
import { hasAdminLoginConfiguration } from "@/lib/admin-login-config"
import { getAdminSessionMutationRequestError, readAdminLoginCredentials } from "@/lib/admin-session-request"
import { getTrustedClientIp } from "@/lib/server/client-ip"
import { logServerEvent } from "@/lib/server/logger"
import { createRequestId, isAllowedOrigin, jsonResponse, optionsResponse } from "@/lib/server/http"
import {
  clearAdminLoginFailures,
  consumeAdminLoginAttempt,
  hasAdminLoginRateLimitProtection,
} from "@/lib/server/admin-login-rate-limit"

const ALLOW_HEADER_VALUE = "POST, OPTIONS"

export function OPTIONS(request: Request) {
  return optionsResponse(createRequestId(request), ALLOW_HEADER_VALUE)
}

export async function POST(request: Request) {
  const requestId = createRequestId(request)
  let stage = "request"
  try {
    return await login(request, requestId, next => { stage = next })
  } catch (error) {
    // Never forward exception messages, stack traces or request data.
    const kind = error instanceof Error && ["NotSupportedError", "OperationError", "TypeError", "ReferenceError", "NeonDbError", "RangeError"].includes(error.name)
      ? error.name : "Error"
    logServerEvent("error", "admin.login.unavailable", { stage, kind })
    return jsonResponse({ ok: false }, { status: 503, requestId })
  }
}

async function login(request: Request, requestId: string, stage: (name: string) => void) {
  const requestError = getAdminSessionMutationRequestError(request, isAllowedOrigin)
  if (requestError) {
    return jsonResponse({ ok: false }, { status: requestError, requestId })
  }

  if (!hasAdminLoginRateLimitProtection()) {
    return jsonResponse({ ok: false }, { status: 503, requestId })
  }

  const clientIp = getTrustedClientIp(request.headers)
  const now = Date.now()

  const credentials = await readAdminLoginCredentials(request)
  const rateLimitEmail = credentials.ok ? credentials.email : ""
  stage("limit")
  if (await consumeAdminLoginAttempt(clientIp, now, rateLimitEmail)) {
    return jsonResponse({ ok: false }, { status: 429, requestId })
  }

  if (!hasAdminLoginConfiguration({
    email: process.env.ADMIN_EMAIL,
    passwordHash: process.env.ADMIN_PASSWORD_HASH,
    sessionSecret: process.env.ADMIN_SESSION_SECRET,
  })) {
    return jsonResponse({ ok: false }, { status: 503, requestId })
  }

  if (!credentials.ok) {
    return jsonResponse({ ok: false }, { status: credentials.status, requestId })
  }
  const { email, password } = credentials
  stage("verify")
  if (!await matchesAdminCredentials(email, password, {
    email: process.env.ADMIN_EMAIL,
    passwordHash: process.env.ADMIN_PASSWORD_HASH,
  })) {
    return jsonResponse({ ok: false }, { status: 401, requestId })
  }

  stage("factor-read")
  const sql = getNeonSql()
  const factors = adminFactors((query, params) => sql.query(query, params))
  const current = await factors.current()
  if (credentials.setup) {
    stage("enroll")
    const session = (await cookies()).get(cookieName)?.value
    if (!session || current || !(await isAdmin())) return jsonResponse({ ok: false }, { status: 403, requestId })
    if (!credentials.enrollment) {
      return jsonResponse(await beginEnrollment(email, session, Date.now()), { requestId })
    }
    if (!(await factors.activate(email, session, credentials.enrollment, credentials.code, Date.now()))) {
      return jsonResponse({ ok: false }, { status: 401, requestId })
    }
    await clearAdminLoginFailures(clientIp, email)
    return jsonResponse({ ok: true }, { requestId })
  }
  stage("factor-check")
  if (current && !credentials.code) {
    return jsonResponse({ requiresCode: true }, { status: 401, requestId })
  }
  if (current && !(await factors.consume(current, credentials.code, Date.now()))) {
    return jsonResponse({ ok: false }, { status: 401, requestId })
  }
  stage("clear")
  await clearAdminLoginFailures(clientIp, email)
  const response = jsonResponse({ ok: true, email }, { requestId })
  stage("store")
  const cookie = await adminCookie(current?.id ?? null)
  stage("response")
  response.cookies.set(cookieName, cookie, { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: adminSessionMaxAgeSeconds })
  return response
}
