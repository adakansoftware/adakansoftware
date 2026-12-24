import { generatedRoutes } from "./generated-route-data.ts"
import { stripLocalePrefix, switchLocalePath, withLocale, type Locale } from "./i18n.ts"

const localizedRoutePairs = generatedRoutes

export function getLocalizedRouteAlternate(pathname: string, targetLocale: Locale) {
  const cleanPath = stripLocalePrefix(pathname)
  const pair = localizedRoutePairs.find((item) => item.tr === cleanPath || item.en === cleanPath)

  if (!pair) return switchLocalePath(pathname, targetLocale)
  return withLocale(pair[targetLocale], targetLocale)
}
