// Older English city URLs were discovered without the language prefix.
export function englishCityRedirect(path: string) {
  const slug = path.replace(/\/$/, "")
  return slug === "/istanbul-software-company" || slug === "/van-software-company"
    ? `/en${slug}`
    : null
}
