import { useEffect, useRef } from 'react'

export default function PauseDialog({ time, onContinue }) {
  const button = useRef(null)
  useEffect(() => { button.current?.focus() }, [])

  return (
    <div
      role="dialog" aria-modal="true" aria-labelledby="pause-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-paper/70 p-6 backdrop-blur-lg"
    >
      <div className="w-full max-w-xs rounded-2xl border border-line bg-card p-6 text-center shadow-xl">
        <h2 id="pause-title" className="text-xl font-bold">Game paused</h2>
        <p className="mt-2 text-sm text-mute">
          The timer is stopped and the board is hidden. You can't play until you continue.
        </p>
        <p className="mt-3 text-2xl font-semibold tabular-nums">{time}</p>
        <button ref={button} onClick={onContinue} className="mt-4 w-full rounded-xl bg-ink py-3 font-semibold text-paper">
          Continue
        </button>
      </div>
    </div>
  )
}
