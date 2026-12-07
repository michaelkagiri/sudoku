import { useState } from 'react'
import Page from '../components/Page'
import ThemeToggle from '../components/ThemeToggle'
import Leaderboard from '../components/Leaderboard'
import LevelDialog from '../components/LevelDialog'

const LEVELS = ['Easy', 'Medium', 'Hard']
const field = 'rounded-xl border border-line px-3 py-2 text-sm'

export default function Home({
  theme, onTheme, configured, name, setName, me, pending,
  board, failed, updatedAt, canContinue, inProgress, onContinue, onPlay,
}) {
  const [draft, setDraft] = useState(name)
  const [showBoard, setShowBoard] = useState(false)
  const [choice, setChoice] = useState(null) // the level whose Play/Cancel pop-up is open
  const saved = draft.trim() !== '' && draft.trim() === name

  const save = (e) => {
    e.preventDefault()
    if (draft.trim()) setName(draft)
  }

  return (
    <Page>
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-extrabold tracking-tight">Sudoku📝</h1>
        <ThemeToggle theme={theme} onCycle={onTheme} />
      </header>

      {configured ? (
        <form onSubmit={save} className="flex gap-1.5">
          <input
            value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={20}
            placeholder="Name…" aria-label="Your name" className={`${field} min-w-0 flex-1 bg-card`}
          />
          <button disabled={saved || !draft.trim()} className={`${field} bg-ink font-semibold text-paper disabled:opacity-50`}>
            {saved ? 'Saved' : 'Save'}
          </button>
          <button type="button" onClick={() => setShowBoard((s) => !s)} className={field}>Top 10</button>
        </form>
      ) : (
        <p className={`${field} text-mute`}>Scores are off. Add your Sheet link as VITE_SHEET_URL (see README).</p>
      )}

      {configured && name && (
        <p className="text-sm text-mute">
          <b className="text-ink">{name}</b> · {me?.points ?? 0} pts · {me?.wins ?? 0} wins
          {pending > 0 && ` · ${pending} to upload`}
        </p>
      )}
      {configured && showBoard && <Leaderboard board={board} failed={failed} updatedAt={updatedAt} />}

      <div className="flex flex-1 flex-col justify-center gap-4 py-6">
        {LEVELS.map((l) => (
          <button
            key={l} onClick={() => setChoice(l)}
            className="rounded-2xl border-2 border-line bg-card py-4 text-lg font-semibold"
          >
            {l}
          </button>
        ))}
      </div>

      <button
        onClick={onContinue} disabled={!canContinue}
        className="w-full rounded-2xl bg-ink py-3 font-semibold text-paper disabled:opacity-40"
      >
        Continue with the previous game
      </button>

      {choice && (
        <LevelDialog
          level={choice} replacing={inProgress}
          onCancel={() => setChoice(null)} onPlay={() => onPlay(choice)}
        />
      )}
    </Page>
  )
}