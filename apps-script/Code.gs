// Paste this into Extensions > Apps Script in your Google Sheet, then deploy as a Web app.
const SHEET = 'Games'
const BASE = { Easy: 100, Medium: 200, Hard: 300 }
const PAR = { Easy: 300, Medium: 600, Hard: 900 } // seconds

// Base points, minus 10 per mistake and 25 per hint, plus a small speed bonus. Never below 0.
function points(g) {
  const speed = Math.max(0, Math.round((PAR[g.diff] - g.secs) / 10))
  return Math.max(0, BASE[g.diff] - g.mistakes * 10 - g.hints * 25 + speed)
}

const json = (obj) =>
  ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)

// Finds the Games tab, creating it with headers the first time.
function sheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet()
  let s = ss.getSheetByName(SHEET)
  if (!s) {
    s = ss.insertSheet(SHEET)
    s.appendRow(['Time', 'Player', 'Name', 'Level', 'Secs', 'Mistakes', 'Hints', 'Points', 'GameId'])
  }
  return s
}

function doPost(e) {
  let g
  try { g = JSON.parse(e.postData.contents) } catch (err) { return json({ error: 'Bad request' }) }

  const valid = BASE[g.diff] && g.player && g.name &&
    typeof g.gid === 'string' && g.gid.length >= 8 && g.gid.length <= 64 &&
    [g.secs, g.mistakes, g.hints].every((n) => Number.isInteger(n) && n >= 0) &&
    g.secs >= 30 // an impossibly fast time is rejected
  if (!valid) return json({ error: 'Invalid game' })

  const pts = points(g)
  const lock = LockService.getScriptLock() // stops two players writing at the same instant
  lock.waitLock(10000)
  try {
    const s = sheet()
    const seen = s.getDataRange().getValues().find((r, i) => i > 0 && r[8] === g.gid)
    if (seen) return json({ points: seen[7] }) // already saved (a retry), so never count it twice
    s.appendRow([new Date(), g.player, String(g.name).slice(0, 20), g.diff, g.secs, g.mistakes, g.hints, pts, g.gid])
  } finally {
    lock.releaseLock()
  }
  return json({ points: pts })
}

function doGet(e) {
  const rows = sheet().getDataRange().getValues().slice(1)
  const players = {}
  rows.forEach(([, id, name, , , , , pts]) => {
    if (!id) return
    const p = players[id] || (players[id] = { id, name, points: 0, wins: 0 })
    p.name = name // the latest name wins, so renaming works
    p.points += Number(pts) || 0
    p.wins++
  })
  const all = Object.values(players).sort((a, b) => b.points - a.points)
  const me = all.find((p) => p.id === (e.parameter && e.parameter.player))
  return json({
    top: all.slice(0, 10).map(({ name, points, wins }) => ({ name, points, wins })),
    me: me ? { name: me.name, points: me.points, wins: me.wins } : null,
  })
}
