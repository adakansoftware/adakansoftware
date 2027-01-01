const year = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Istanbul", year: "numeric" })

export function istanbulYear(date = new Date()) {
  return year.format(date)
}
