/** The waiting state: three signal dots, no spinner. */
export function Loader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center justify-center gap-2 py-10"
    >
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          aria-hidden="true"
          className="pulse-dot size-2 rounded-full bg-sg-signal"
          style={{ animationDelay: `${index * 160}ms` }}
        />
      ))}
      <span className="sr-only">Loading</span>
    </div>
  )
}
