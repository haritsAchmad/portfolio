// Visit totals for the footer. Framework-free, so another site can copy it
// together with api/visits.js and scripts/vite-flags.js.
const isCount = (value) => Number.isSafeInteger(value) && value >= 0

// Returns { total, countries } or null when there is nothing trustworthy to show.
export const parseVisits = (data) => {
  if (!isCount(data?.total) || data.total === 0 || !Array.isArray(data.countries)) return null
  const countries = data.countries
    .filter((item) => /^[A-Z]{2}$/.test(item?.code) && isCount(item.visits))
    .map(({ code, visits, last }) => ({ code, visits, last: /^\d{4}-\d{2}-\d{2}$/.test(last) ? last : null }))
  return { total: data.total, countries }
}

export const fetchVisits = async (url = '/api/visits') => {
  try {
    const response = await fetch(url)
    return response.ok ? parseVisits(await response.json()) : null
  } catch {
    return null
  }
}

export const flagUrl = (code) => `/flags/${code.toLowerCase()}.svg`

// '2026-12-26' -> 'Dec 26, 2026' or '26 Des 2026'; the day is not shifted by
// the visitor's own time zone.
export const formatDay = (day, locale) =>
  new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(`${day}T00:00:00Z`))

export const countryName = (code, locale) => {
  try {
    return new Intl.DisplayNames([locale], { type: 'region' }).of(code) ?? code
  } catch {
    return code
  }
}
