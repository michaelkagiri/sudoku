import Page from '../components/Page'
import Board from '../components/Board'
import NumberPad from '../components/NumberPad'
import ThemeToggle from '../components/ThemeToggle'
import { Tools } from '../components/Controls'
import { fmt } from '../format'

const Count = ({ label, value }) => (
  <span className="flex items-center gap-2">
    {label}
    <b className="min-w-9 rounded-md border border-line bg-card px-2 py-0.5 text-center tabular-nums">{value}</b>
  </span>
)

export default function Game({
  game, sel, setSel, pencil, setPencil, won, enter, hint, left,
  winNote, paused, theme, onTheme, onBack, onPause,
}) {
  const timeBox = 'flex flex-1 items-center justify-center gap-2 rounded-xl border border-line px-3 py-2 text-sm tabular-nums'

  return (
    // `inert` stops taps, typing and Tab from reaching the game while it is paused
    <Page inert={paused ? '' : undefined}>
      <header className="flex items-center gap-2">
        <button onClick={onBack} aria-label="Back to menu" className="grid size-10 shrink-0 place-items-center rounded-full border border-line">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>

        {won ? (
          <span className={timeBox}>Time {fmt(game.secs)}</span>
        ) : (
          <button onClick={onPause} aria-label="Pause game" className={timeBox}>
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
            Time {fmt(game.secs)}
          </button>
        )}

        <ThemeToggle theme={theme} onCycle={onTheme} />
      </header>

      {/* everything under the header sits in one block that is centered in the free space */}
      <div className="flex flex-1 flex-col justify-center gap-3">
        <div className="flex items-center justify-between gap-2 text-sm">
         <Count label="Mistakes:" value={game.mistakes} />
          <span
            aria-label={`Level: ${game.diff}`}
            className="rounded-full bg-same px-3 py-0.5 text-xs font-semibold tracking-wide uppercase">
            {game.diff}
          </span>
         <Count label="Hints taken" value={game.hints} />
        </div>

        <Board game={game} sel={sel} onSelect={setSel} />

        {won && <p className="rounded-xl bg-same p-3 text-center font-semibold">Solved in {fmt(game.secs)}.{winNote}</p>}

        <Tools pencil={pencil} onPencil={() => setPencil((p) => !p)} onErase={() => enter(0)} onHint={hint} />
        <NumberPad left={left} onPick={enter} />
      </div>
    </Page>
  )
}