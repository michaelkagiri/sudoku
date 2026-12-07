import { useState, useEffect } from 'react'

const ORDER = ['system', 'light', 'dark']
const COLORS = { light: '#e6ebf1', dark: '#0e1322' }

const read = () => {
  try {
    const t = localStorage.getItem('theme')
    return ORDER.includes(t) ? t : 'system'
  } catch {
    return 'system'
  }
}

// 'system' follows the device; 'light' / 'dark' override it and are remembered.
export default function useTheme() {
  const [theme, setTheme] = useState(read)

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'system') root.removeAttribute('data-theme')
    else root.setAttribute('data-theme', theme)

    // Keep the browser / status bar color in step with the chosen theme.
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
      const mediaDark = (m.getAttribute('media') || '').includes('dark')
      m.content = theme === 'system' ? COLORS[mediaDark ? 'dark' : 'light'] : COLORS[theme]
    })

    try {
      if (theme === 'system') localStorage.removeItem('theme')
      else localStorage.setItem('theme', theme)
    } catch {}
  }, [theme])

  const cycle = () => setTheme((t) => ORDER[(ORDER.indexOf(t) + 1) % ORDER.length])
  return [theme, cycle]
}
