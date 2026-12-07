import { useState, useEffect, useCallback } from 'react'
import { generate } from '../sudoku'

const KEY = 'sudoku-save-v1'
const ARROWS = { ArrowUp: -9, ArrowDown: 9, ArrowLeft: -1, ArrowRight: 1 }
export const LEVELS = { Easy: 38, Medium: 46, Hard: 52 }

const fresh = (diff) => {
  const { puzzle, solution } = generate(LEVELS[diff])
  return { diff, puzzle, solution, grid: [...puzzle], notes: Array(81).fill(0), secs: 0, mistakes: 0, hints: 0, submitted: false, paused: false }
}
const load = () => {
  try {
    const s = JSON.parse(localStorage.getItem(KEY))
    if (s?.grid?.length === 81 && s.solution?.length === 81) return { mistakes: 0, hints: 0, submitted: false, paused: false, ...s }
  } catch {}
  return fresh('Easy')
}

export default function useSudoku(active = true) {
  const [game, setGame] = useState(load)
  const [sel, setSel] = useState(null)
  const [pencil, setPencil] = useState(false)
  const won = game.grid.every((v, i) => v === game.solution[i])

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(game)) } catch {}
  }, [game])

  useEffect(() => {
    if (!active || won || game.paused) return
    const t = setInterval(() => setGame((s) => ({ ...s, secs: s.secs + 1 })), 1000)
    return () => clearInterval(t)
  }, [active, won, game.paused])

  const enter = useCallback((v) => {
    if (!active || sel === null || won || game.paused || game.puzzle[sel]) return
    setGame((s) => {
      const grid = [...s.grid], notes = [...s.notes]
      let mistakes = s.mistakes
      if (v === 0) { grid[sel] = 0; notes[sel] = 0 }
      else if (pencil) { if (grid[sel]) return s; notes[sel] ^= 1 << v }
      else { grid[sel] = v; notes[sel] = 0; if (v !== s.solution[sel]) mistakes++ }
      return { ...s, grid, notes, mistakes }
    })
  }, [active, sel, won, game.paused, game.puzzle, pencil])

  const move = useCallback((d) => setSel((s) => {
    if (s === null) return s
    const n = s + d
    const wraps = (d === 1 && s % 9 === 8) || (d === -1 && s % 9 === 0)
    return n < 0 || n > 80 || wraps ? s : n
  }), [])

  useEffect(() => {
    const onKey = (e) => {
      if (!active || game.paused) return
      if (/^[1-9]$/.test(e.key)) enter(+e.key)
      else if (['Backspace', 'Delete', '0'].includes(e.key)) enter(0)
      else if (e.key in ARROWS) { e.preventDefault(); move(ARROWS[e.key]) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [enter, move, active, game.paused])

  const hint = () => {
    if (!active || sel === null || game.paused || game.puzzle[sel] || game.grid[sel] === game.solution[sel] || won) return
    setGame((s) => {
      const grid = [...s.grid], notes = [...s.notes]
      grid[sel] = s.solution[sel]
      notes[sel] = 0
      return { ...s, grid, notes, hints: s.hints + 1 }
    })
  }
  const start = (diff) => { setGame(fresh(diff)); setSel(null) }
  const left = (v) => 9 - game.grid.filter((x, i) => x === v && x === game.solution[i]).length

  return {
    game, sel, setSel, pencil, setPencil, won, enter, hint, start, left,
    markSubmitted: () => setGame((s) => ({ ...s, submitted: true })),
    pause: () => setGame((s) => ({ ...s, paused: true })),
    resume: () => setGame((s) => ({ ...s, paused: false })),
  }
}
