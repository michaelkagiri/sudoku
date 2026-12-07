import { useState, useEffect } from 'react'

// Two pages: 'home' and 'game'. The phone's own Back button returns from the game to home.
export default function usePage() {
  const [page, setPage] = useState('home')

  useEffect(() => {
    const onPop = () => setPage('home')
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const openGame = () => {
    history.pushState({ page: 'game' }, '')
    setPage('game')
  }
  const goHome = () => {
    if (history.state?.page === 'game') history.back()
    else setPage('home')
  }
  return [page, openGame, goHome]
}
