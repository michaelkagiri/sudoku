import { useEffect, useRef, useState, useCallback } from 'react'
import { flush, enqueue, readQueue, configured, uid } from '../sheet'

// Queues each finished game on the device, then uploads whenever the Sheet is reachable.
export default function useScore({ game, won, name, markSubmitted, onSaved }) {
  const [points, setPoints] = useState(null)
  const [pending, setPending] = useState(() => readQueue().length)
  const mine = useRef(null)

  const sync = useCallback(async () => {
    const results = await flush(name)
    setPending(readQueue().length)
    if (Object.keys(results).length) {
      if (mine.current in results) setPoints(results[mine.current])
      onSaved()
    }
  }, [name, onSaved])

  // 1. A win goes into the on-device queue first, so it survives being offline or closing the app.
  useEffect(() => {
    if (!won || game.submitted || !configured) return
    const gid = uid()
    mine.current = gid
    enqueue({ gid, diff: game.diff, secs: game.secs, mistakes: game.mistakes, hints: game.hints })
    markSubmitted()
    setPending(readQueue().length)
    sync()
  }, [won])

  // 2. Try to upload on start, when the nickname is set, when the connection returns, and every minute.
  useEffect(() => {
    sync()
    const whenVisible = () => document.visibilityState === 'visible' && sync()
    window.addEventListener('online', sync)
    document.addEventListener('visibilitychange', whenVisible)
    const timer = setInterval(sync, 60000)
    return () => {
      window.removeEventListener('online', sync)
      document.removeEventListener('visibilitychange', whenVisible)
      clearInterval(timer)
    }
  }, [sync])

  useEffect(() => { if (!won) setPoints(null) }, [won])

  return { points, pending }
}
