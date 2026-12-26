import { neon } from '@neondatabase/serverless'

// Public totals for the footer: all visits, and per country the visits
// and the day of the latest one (never the time). Nothing else leaves the
// database. Vercel's CDN keeps the answer for five minutes, so
// visitors do not each cause a query. A query string would be a new cache entry
// every time, so those requests are refused before the database.
// Opening a second page of the site in the same half hour is the same visit.
const COUNTRY_PATTERN = /^[A-Z]{2}$/
const CACHE = 'public, max-age=60, s-maxage=300, stale-while-revalidate=300'

const failure = (error, status) => Response.json({ error }, { status, headers: { 'Cache-Control': 'no-store' } })

export const summarize = (rows) => {
  const total = rows.reduce((sum, row) => sum + Number(row.visits), 0)
  const countries = rows
    .filter((row) => COUNTRY_PATTERN.test(row.country ?? ''))
    .map((row) => ({ code: row.country, visits: Number(row.visits), last: row.last ?? null }))
    .sort((left, right) => right.visits - left.visits || left.code.localeCompare(right.code))
  return { total, countries }
}

export async function handleVisits(request, connect) {
  if (request.url.includes('?')) return failure('Query strings are not supported.', 400)
  try {
    const sql = connect()
    if (!sql) return failure('Analytics database is not configured.', 503)
    const rows = await sql`
      SELECT
        metadata->>'country' AS country,
        count(*)::int AS visits,
        to_char(max(created_at) AT TIME ZONE 'Asia/Jakarta', 'YYYY-MM-DD') AS last
      FROM analytics_events AS view
      WHERE event_name = 'page_view'
        AND NOT EXISTS (
          SELECT 1 FROM analytics_events AS earlier
          WHERE earlier.session_id = view.session_id
            AND earlier.path <> view.path
            AND earlier.id < view.id
            AND earlier.created_at > view.created_at - interval '30 minutes'
        )
      GROUP BY 1
    `
    return Response.json(summarize(rows), { headers: { 'Cache-Control': CACHE } })
  } catch (error) {
    console.error('Failed to read visit totals:', error instanceof Error ? error.message : 'unknown error')
    return failure('Failed to read visit totals.', 500)
  }
}

export function GET(request) {
  return handleVisits(request, () => (process.env.DATABASE_URL ? neon(process.env.DATABASE_URL) : null))
}
