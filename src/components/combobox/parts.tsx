import { Check, ChevronDown } from "lucide-react"
import { matchLabel } from "./match"
import {
  comboboxIconClassName,
  comboboxMatchClassName,
  comboboxMatchRestClassName,
} from "./styles"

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
  return <ChevronDown aria-hidden className={className} />
}

export function CheckIcon() {
  return <Check aria-hidden className={comboboxIconClassName} />
}
