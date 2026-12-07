export default function Leaderboard({ board, failed, updatedAt }) {
  return (
    <section className="rounded-xl border border-line bg-card p-4">
      <h2 className="mb-2 text-lg font-bold">Top players</h2>
      {failed && board && (
        <p className="mb-2 text-xs text-mute">Offline. Showing the scores saved on {new Date(updatedAt).toLocaleString()}.</p>
      )}
      {failed && !board && <p className="text-sm text-bad">Couldn't reach the scoreboard yet. Try again when you're online.</p>}
      {!board && !failed && <p className="text-sm text-mute">Loading…</p>}
      {board && !board.top?.length && <p className="text-sm text-mute">No scores yet. Win a game to be first.</p>}
      <ol className="flex flex-col gap-1 text-sm">
        {board?.top?.map((r, i) => (
          <li key={i} className="flex justify-between gap-2">
            <span className="truncate">{i + 1}. {r.name}</span>
            <span className="shrink-0 font-semibold tabular-nums">
              {r.points} <span className="font-normal text-mute">({r.wins} wins)</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}
