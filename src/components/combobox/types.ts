import type { ReactNode } from "react"
import type { InputSize } from "../input/types"

export interface ComboboxOption {
  value: string
  /** Shown in the list, matched while typing (including Hangul initial consonants), and put in the input once chosen. */
  label: string
  disabled?: boolean
}

export interface ComboboxProps {
  options: readonly ComboboxOption[]
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  size?: InputSize
  placeholder?: string
  /** The selected value submits under this name, not the typed text. */
  name?: string
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  /** Marks the value as wrong with `aria-invalid`. Pair it with a message linked through `aria-describedby`. */
  invalid?: boolean
  /** Shows a button that clears the selection and the typed text. */
  clearable?: boolean
  /** Accessible name of the clear button. */
  clearLabel?: string
  /** Accessible name of the button that opens the list. */
  triggerLabel?: string
  /** Shown in the list when nothing matches. */
  emptyMessage?: ReactNode
  /** Applies to the bordered group around the input. */
  className?: string
  "aria-label"?: string
  "aria-describedby"?: string
}
