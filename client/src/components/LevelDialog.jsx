import { useEffect, useRef } from 'react'

export default function LevelDialog({ level, replacing, onPlay, onCancel }) {
  const play = useRef(null)
  const cancel = useRef(onCancel)
  cancel.current = onCancel

  useEffect(() => {
    play.current?.focus()
    const onKey = (e) => e.key === 'Escape' && cancel.current()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div
      role="dialog" aria-modal="true" aria-labelledby="level-title" onClick={onCancel}
      className="fixed inset-0 z-50 flex items-center justify-center bg-paper/70 p-6 backdrop-blur-lg"
    >
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-xs rounded-2xl border border-line bg-card p-6 text-center shadow-xl">
        <h2 id="level-title" className="text-xl font-bold">Play {level}?</h2>
        <p className="mt-2 text-sm text-mute">
          {replacing
            ? 'This starts a new puzzle and replaces the game you have in progress.'
            : `Start a new ${level.toLowerCase()} puzzle.`}
        </p>
        <div className="mt-4 flex gap-2">
          <button onClick={onCancel} className="flex-1 rounded-xl border border-line py-3 font-semibold">Cancel</button>
          <button ref={play} onClick={onPlay} className="flex-1 rounded-xl bg-ink py-3 font-semibold text-paper">Play</button>
        </div>
      </div>
    </div>
  )
}