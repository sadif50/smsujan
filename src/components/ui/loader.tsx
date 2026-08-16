/**
 * The acquiring state: a receiver waiting for the page to come round on the
 * transmission. Static bars rather than a spinner — this world has no
 * rounded, rotating anything.
 */
export function Loader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center gap-3 border border-tt-rule px-4 py-6"
    >
      <span className="flex gap-1" aria-hidden="true">
        <span className="h-4 w-1.5 bg-tt-data opacity-100" />
        <span className="h-4 w-1.5 bg-tt-data opacity-70" />
        <span className="h-4 w-1.5 bg-tt-data opacity-40" />
        <span className="h-4 w-1.5 bg-tt-data opacity-20" />
      </span>
      <span className="text-cell font-bold uppercase tracking-[0.14em] text-tt-data">
        Searching
      </span>
    </div>
  )
}
