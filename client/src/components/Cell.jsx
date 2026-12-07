import { DIGITS } from '../sudoku'

export default function Cell({ i, v, notes, given, selected, peer, same, bad, onSelect }) {
  const r = Math.floor(i / 9), c = i % 9
  const bg = selected ? 'bg-sel' : bad ? 'bg-badbg' : same ? 'bg-same' : peer ? 'bg-peer' : 'bg-card'
  const text = bad ? 'text-bad' : given ? 'font-bold text-ink' : 'text-user'
  const right = c % 3 === 2 && c < 8 ? 'border-r-2 border-r-thick' : 'border-r border-r-line'
  const bottom = r % 3 === 2 && r < 8 ? 'border-b-2 border-b-thick' : 'border-b border-b-line'

  return (
    <button
      onClick={() => onSelect(i)}
      aria-label={`Row ${r + 1}, column ${c + 1}${v ? `, ${v}` : ', empty'}`}
      className={`flex aspect-square items-center justify-center text-[clamp(1.1rem,5.6vw,1.7rem)] ${bg} ${text} ${right} ${bottom}`}
    >
      {v || (notes ? (
        <span className="grid size-full grid-cols-3 text-[clamp(0.45rem,2.4vw,0.7rem)] font-normal text-mute">
          {DIGITS.map((n) => (
            <i key={n} className="flex items-center justify-center not-italic">{notes & (1 << n) ? n : ''}</i>
          ))}
        </span>
      ) : '')}
    </button>
  )
}
