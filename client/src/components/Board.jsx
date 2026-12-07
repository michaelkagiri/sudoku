import Cell from './Cell'

export default function Board({ game, sel, onSelect }) {
  const { grid, puzzle, solution, notes } = game
  const sr = sel === null ? -1 : Math.floor(sel / 9)
  const sc = sel === null ? -1 : sel % 9
  const sv = sel === null ? 0 : grid[sel]

  return (
    <section aria-label="Sudoku board" className="grid aspect-square grid-cols-9 overflow-hidden rounded-md border-2 border-thick bg-card">
      {grid.map((v, i) => {
        const r = Math.floor(i / 9), c = i % 9
        const peer = sel !== null && (r === sr || c === sc ||
          (Math.floor(r / 3) === Math.floor(sr / 3) && Math.floor(c / 3) === Math.floor(sc / 3)))
        return (
          <Cell
            key={i} i={i} v={v} notes={notes[i]} given={!!puzzle[i]}
            selected={i === sel} peer={peer} same={!!sv && v === sv && i !== sel}
            bad={!!v && v !== solution[i]} onSelect={onSelect}
          />
        )
      })}
    </section>
  )
}
