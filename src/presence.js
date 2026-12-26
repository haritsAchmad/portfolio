import { ref } from 'vue'
import { browserStorage, sessionId, shouldTrack } from './analytics'

// Number of people viewing the site now, or null while unknown. Only a
// visible tab reports itself, so a forgotten background tab is not counted.
const BEAT_MS = 60 * 1000

export const activeViewers = ref(null)

const beat = async (session) => {
  try {
    const response = await fetch('/api/presence', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ session_id: session }),
    })
    const data = response.ok ? await response.json() : null
    activeViewers.value = Number.isSafeInteger(data?.active) && data.active > 0 ? data.active : null
  } catch {
    activeViewers.value = null
  }
}

// Call after the page view was sent: the server notes the time on that record.
export const startPresence = () => {
  const storage = browserStorage('sessionStorage')
  if (!shouldTrack() || !storage) return
  const session = sessionId(storage)
  let last = 0
  const tick = () => {
    if (document.hidden || Date.now() - last < BEAT_MS - 1000) return
    last = Date.now()
    beat(session)
  }
  tick()
  setInterval(tick, BEAT_MS)
  document.addEventListener('visibilitychange', tick)
}
