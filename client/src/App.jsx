import useSudoku from './hooks/useSudoku'
import useTheme from './hooks/useTheme'
import usePlayer from './hooks/usePlayer'
import usePage from './hooks/usePage'
import useBoard from './hooks/useBoard'
import useScore from './hooks/useScore'
import { configured } from './sheet'
import { fmt } from './format'
import Home from './pages/Home'
import Game from './pages/Game'
import PauseDialog from './components/PauseDialog'

export default function App() {
  const [theme, cycleTheme] = useTheme()
  const [name, setName] = usePlayer()
  const [page, openGame, goHome] = usePage()
  const { board, failed, updatedAt, refresh } = useBoard()
  const sudoku = useSudoku(page === 'game') // the timer only runs while the game page is open
  const { game, won } = sudoku
  const { points, pending } = useScore({ game, won, name, markSubmitted: sudoku.markSubmitted, onSaved: refresh })

  const winNote =
    points !== null ? ` +${points} points!`
    : !configured ? ''
    : !name ? ' Add your name on the home page to save your score.'
    : pending > 0 ? (navigator.onLine ? ' Saving your score…' : " You're offline. Your score is kept here and uploads when you're back online.")
    : ''

  if (page === 'home') {
    return (
      <Home
        theme={theme} onTheme={cycleTheme} configured={configured}
        name={name} setName={setName} me={board?.me} pending={pending}
        board={board} failed={failed} updatedAt={updatedAt}
        canContinue={!won} inProgress={!won && game.secs > 0}
        onContinue={openGame}
        onPlay={(level) => { sudoku.start(level); openGame() }}
      />
    )
  }

  return (
    <>
      <Game
        {...sudoku} winNote={winNote} paused={game.paused}
        theme={theme} onTheme={cycleTheme} onBack={goHome} onPause={sudoku.pause}
      />
      {game.paused && !won && <PauseDialog time={fmt(game.secs)} onContinue={sudoku.resume} />}
    </>
  )
}