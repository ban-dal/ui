import { matchLabel } from "./match"
import type { LeavingRow } from "./behavior"
import { comboboxIconClassName, comboboxItemClassName, comboboxLeavingClassName, comboboxMatchClassName, comboboxMatchRestClassName } from "./styles"

/** The label with the part that matched the query marked. Its text content stays the whole label. */
export function MatchedLabel({ label, query }: { label: string; query: string }) {
  const range = matchLabel(label, query)
  if (!range) return <span>{label}</span>
  return (
    <span className={comboboxMatchRestClassName}>
      {label.slice(0, range.start)}
      <mark className={comboboxMatchClassName}>{label.slice(range.start, range.end)}</mark>
      {label.slice(range.end)}
    </span>
  )
}

export function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6l4 4 4-4" />
    </svg>
  )
}

export function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={comboboxIconClassName} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 8.5l3 3 6-7" />
    </svg>
  )
}

/**
 * Rows that just left the list, drawn where they were while they fade out. Hidden from assistive
 * technology and the pointer: they are pictures of rows, not options.
 */
export function LeavingRows<T extends { label: string }>({
  rows,
  query,
  onDone,
}: {
  rows: LeavingRow<T>[]
  query: string
  onDone: (key: number) => void
}) {
  return rows.map((row) => (
    <div
      key={row.key}
      aria-hidden="true"
      className={`${comboboxItemClassName} ${comboboxLeavingClassName}`}
      style={{ top: row.top, height: row.height }}
      onAnimationEnd={() => onDone(row.key)}
    >
      <MatchedLabel label={row.option.label} query={query} />
    </div>
  ))
}
