const URL = import.meta.env.VITE_SHEET_URL
export const configured = Boolean(URL)
const QUEUE = 'pendingGames'

export const uid = () => crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`

// No login: each device gets a random ID so the sheet can tell players apart.
export const playerId = () => {
  try {
    let id = localStorage.getItem('playerId')
    if (!id) { id = uid(); localStorage.setItem('playerId', id) }
    return id
  } catch {
    return 'anonymous'
  }
}

export async function submitGame(g, name) {
  // No headers on purpose: a plain-text POST avoids a CORS preflight that Apps Script can't answer.
  const res = await fetch(URL, {
    method: 'POST',
    body: JSON.stringify({
      gid: g.gid, player: playerId(), name,
      diff: g.diff, secs: g.secs, mistakes: g.mistakes, hints: g.hints,
    }),
  })
  return res.json() // { points } or { error }
}

export async function getBoard() {
  const res = await fetch(`${URL}?player=${playerId()}`)
  return res.json() // { top: [{ name, points, wins }], me: { name, points, wins } | null }
}

// ---- Outbox: finished games wait on the device until they are uploaded ----
export const readQueue = () => {
  try { return JSON.parse(localStorage.getItem(QUEUE)) || [] } catch { return [] }
}
const writeQueue = (q) => {
  try { localStorage.setItem(QUEUE, JSON.stringify(q)) } catch {}
}
export const enqueue = (g) => writeQueue([...readQueue(), g])

let flushing = false

// Uploads queued games one by one. Stops quietly when offline; the rest wait for next time.
// Each game carries a unique id, so a retry can never be counted twice by the sheet.
export async function flush(name) {
  const results = {}
  if (flushing || !name || !configured) return results
  flushing = true
  try {
    for (let n = 0; n < 50; n++) {
      const g = readQueue()[0]
      if (!g) break
      const r = await submitGame(g, name) // throws while offline
      writeQueue(readQueue().filter((x) => x.gid !== g.gid))
      if (r.points != null) results[g.gid] = r.points
    }
  } catch {
    // offline or unreachable: whatever is left stays queued
  } finally {
    flushing = false
  }
  return results
}
