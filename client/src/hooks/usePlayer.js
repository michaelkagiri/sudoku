import { useState } from 'react'

export default function usePlayer() {
  const [name, setNameState] = useState(() => {
    try { return localStorage.getItem('playerName') || '' } catch { return '' }
  })
  const setName = (n) => {
    const v = n.trim().slice(0, 20)
    try { localStorage.setItem('playerName', v) } catch {}
    setNameState(v)
  }
  return [name, setName]
}
