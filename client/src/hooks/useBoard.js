import { useState, useEffect, useCallback } from 'react'
import { getBoard, configured } from '../sheet'

const CACHE = 'boardCache'
const readCache = () => {
  try { return JSON.parse(localStorage.getItem(CACHE)) } catch { return null }
}

// Loads the leaderboard and this player's totals; keeps the last copy for offline viewing.
export default function useBoard() {
  const [saved, setSaved] = useState(readCache) // { board, at } | null
  const [failed, setFailed] = useState(false)

  const refresh = useCallback(() => {
    if (!configured) return
    getBoard()
      .then((board) => {
        if (!board.top) throw new Error('Unexpected reply')
        const next = { board, at: Date.now() }
        try { localStorage.setItem(CACHE, JSON.stringify(next)) } catch {}
        setSaved(next)
        setFailed(false)
      })
      .catch(() => setFailed(true))
  }, [])

  useEffect(() => {
    refresh()
    window.addEventListener('online', refresh)
    return () => window.removeEventListener('online', refresh)
  }, [refresh])

  return { board: saved?.board ?? null, updatedAt: saved?.at ?? null, failed, refresh }
}
