import { DIGITS } from '../sudoku'

export default function NumberPad({ left, onPick }) {
  return (
    <div className="grid grid-cols-9 gap-1">
      {DIGITS.map((n) => (
        <button
          key={n} disabled={left(n) <= 0} onClick={() => onPick(n)}
          className="rounded-lg border border-line bg-card pt-2.5 pb-1.5 text-xl font-semibold text-user disabled:cursor-default disabled:opacity-30"
        >
          {n}
          <small className="block text-[0.62rem] font-normal text-mute">{left(n)}</small>
        </button>
      ))}
    </div>
  )
}
