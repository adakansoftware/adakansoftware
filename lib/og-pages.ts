import { generatedRoutes } from "./generated-route-data.ts"

export const ogPages: Record<string, { tr: string; en: string; accent: string }> = Object.fromEntries(
  generatedRoutes.map(route => [route.key, { ...route.titles, accent: "#0066ff" }]),
)

export function getOgPageKey(page: string): string {
  const route = generatedRoutes.find(route => route.key === page || [route.tr, route.en].some(path => path.slice(1) === page || (path.startsWith("/blog/") && path.slice(6) === page)))
  return route?.key ?? "home"
}
