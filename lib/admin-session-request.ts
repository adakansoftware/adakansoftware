import { hasJsonContentType, readBoundedJsonObject } from "./request-body.ts"

export function getAdminSessionMutationRequestError(
  request: Request,
  isAllowedOrigin: (request: Request) => boolean,
) {
  return isAllowedOrigin(request) ? null : 403
}

const adminLoginMaxBodyBytes = 8 * 1024

export async function readAdminLoginCredentials(request: Request) {
  if (!hasJsonContentType(request)) {
    return { ok: false as const, status: 400 as const }
  }

  const rawContentLength = request.headers.get("content-length")
  if (rawContentLength && (!/^\d+$/.test(rawContentLength.trim()) || Number(rawContentLength) > adminLoginMaxBodyBytes)) {
    return { ok: false as const, status: 413 as const }
  }

  const parsed = await readBoundedJsonObject(request, adminLoginMaxBodyBytes)
  if (!parsed.ok) return parsed

  const { code = "", enrollment = "", setup = false } = parsed.body
  if (typeof code !== "string" || typeof enrollment !== "string" || typeof setup !== "boolean") {
    return { ok: false as const, status: 400 as const }
  }
  return { ok: true as const, code: code.trim(), enrollment, setup: setup === true }
}
