// Visit totals for the footer. Framework-free, so another site can copy it
// together with api/visits.js and scripts/vite-flags.js.
const isCount = (value) => Number.isSafeInteger(value) && value >= 0

// Returns { total, countries } or null when there is nothing trustworthy to show.
export const parseVisits = (data) => {
  if (!isCount(data?.total) || data.total === 0 || !Array.isArray(data.countries)) return null
  const countries = data.countries.filter((item) => /^[A-Z]{2}$/.test(item?.code) && isCount(item.visits))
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

export const countryName = (code, locale) => {
  try {
    return new Intl.DisplayNames([locale], { type: 'region' }).of(code) ?? code
  } catch {
    return code
  }
}
