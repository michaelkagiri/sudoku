const shuffle = (a) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function canPlace(g, i, v) {
  const r = Math.floor(i / 9), c = i % 9
  for (let k = 0; k < 9; k++) {
    if (r * 9 + k !== i && g[r * 9 + k] === v) return false
    if (k * 9 + c !== i && g[k * 9 + c] === v) return false
  }
  const br = r - (r % 3), bc = c - (c % 3)
  for (let a = 0; a < 3; a++)
    for (let b = 0; b < 3; b++) {
      const j = (br + a) * 9 + bc + b
      if (j !== i && g[j] === v) return false
    }
  return true
}

function fill(g) {
  const i = g.indexOf(0)
  if (i < 0) return true
  for (const v of shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9])) {
    if (canPlace(g, i, v)) {
      g[i] = v
      if (fill(g)) return true
      g[i] = 0
    }
  }
  return false
}

// Counts solutions (stops at `limit`), always branching on the most constrained cell.
function count(g, limit) {
  let best = -1, opts = []
  for (let i = 0; i < 81; i++) {
    if (g[i]) continue
    const c = []
    for (let v = 1; v <= 9; v++) if (canPlace(g, i, v)) c.push(v)
    if (best < 0 || c.length < opts.length) {
      best = i
      opts = c
      if (!c.length) return 0
    }
  }
  if (best < 0) return 1
  let n = 0
  for (const v of opts) {
    g[best] = v
    n += count(g, limit - n)
    g[best] = 0
    if (n >= limit) break
  }
  return n
}

// Removes up to `holes` cells while keeping exactly one solution.
export function generate(holes) {
  const solution = Array(81).fill(0)
  fill(solution)
  const puzzle = [...solution]
  for (const i of shuffle([...Array(81).keys()])) {
    if (holes <= 0) break
    const keep = puzzle[i]
    puzzle[i] = 0
    if (count([...puzzle], 2) !== 1) puzzle[i] = keep
    else holes--
  }
  return { puzzle, solution }
}
export const DIGITS = [1, 2, 3, 4, 5, 6, 7, 8, 9]
