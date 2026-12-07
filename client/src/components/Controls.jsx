const btn = 'flex-1 rounded-xl border border-line px-1 py-2 text-sm'
const active = 'border-ink bg-ink text-paper'

export function Tools({ pencil, onPencil, onErase, onHint }) {
  return (
    <div className="flex gap-1.5">
      <button onClick={onErase} className={btn}>Erase</button>
      <button onClick={onHint} className={btn}>Hints</button>
      <button onClick={onPencil} className={`${btn} ${pencil ? active : ''}`}>Notes {pencil ? 'on' : 'off'}</button>
    </div>
  )
}
