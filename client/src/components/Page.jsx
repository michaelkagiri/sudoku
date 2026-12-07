// Shared frame for every page: centered, phone-width column that respects notches and home bars.
export default function Page({ children, ...rest }) {
  return (
    <main
      {...rest}
      className="mx-auto flex min-h-dvh w-full max-w-110 flex-col gap-3 px-3 pt-[max(env(safe-area-inset-top),1rem)] pb-[max(env(safe-area-inset-bottom),1rem)]"
    >
      {children}
    </main>
  )
}
