import { neon } from '@neondatabase/serverless'
import { MAX_BODY_BYTES, SESSION_PATTERN, isCrossSite } from './analytics.js'

// How many people have the site open right now. An open tab calls this about
// once a minute with its per-visit ID. The time is noted on the page view that
// tab already has (metadata.seen), so nothing is created here and an unknown
// ID changes nothing.
export const ACTIVE_SECONDS = 130
const MIN_SECONDS_BETWEEN_WRITES = 45

const reply = (body, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

export async function handlePresence(request, connect) {
  try {
    if (Number(request.headers.get('content-length') || 0) > MAX_BODY_BYTES) return reply({ error: 'Presence payload too large.' }, 413)
    const body = await request.json().catch(() => null)
    const session = body?.session_id
    if (typeof session !== 'string' || !SESSION_PATTERN.test(session)) return reply({ error: 'Invalid presence event.' }, 400)
    if (isCrossSite(request.headers)) return reply({ error: 'Cross-site presence events are not accepted.' }, 403)

    const sql = connect()
    if (!sql) return reply({ error: 'Analytics database is not configured.' }, 503)

    const rows = await sql`
      WITH seen AS (
        UPDATE analytics_events
        SET metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object('seen', extract(epoch FROM now())::bigint)
        WHERE id = (
          SELECT max(id) FROM analytics_events
          WHERE session_id = ${session}::text AND created_at > now() - interval '1 day'
        )
        AND coalesce((metadata->>'seen')::bigint, 0) < extract(epoch FROM now()) - ${MIN_SECONDS_BETWEEN_WRITES}::int
      )
      SELECT count(DISTINCT session_id)::int AS others
      FROM analytics_events
      WHERE created_at > now() - interval '1 day'
        AND session_id <> ${session}::text
        AND greatest(extract(epoch FROM created_at), coalesce((metadata->>'seen')::bigint, 0))
          > extract(epoch FROM now()) - ${ACTIVE_SECONDS}::int
    `
    // The caller is looking at the page, so it always counts.
    return reply({ active: Number(rows[0].others) + 1 })
  } catch (error) {
    console.error('Failed to update presence:', error instanceof Error ? error.message : 'unknown error')
    return reply({ error: 'Failed to update presence.' }, 500)
  }
}

export function POST(request) {
  return handlePresence(request, () => (process.env.DATABASE_URL ? neon(process.env.DATABASE_URL) : null))
}
