const LABEL = { system: 'Auto', light: 'Light', dark: 'Dark' }

export default function ThemeToggle({ theme, onCycle }) {
  return (
    <button
      onClick={onCycle}
      aria-label={`Theme: ${LABEL[theme]}. Tap to change.`}
      className="rounded-xl border border-line px-3 py-1 text-sm"
    >
      Theme: {LABEL[theme]}
    </button>
  )
}
