import type { InputSize } from "../input/types"

export interface EmailInputProps {
  /** The address as typed or completed. Any text is accepted; the domains only suggest. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Domains suggested after the local part, in this order. Defaults to well-known Korean mail domains. */
  domains?: readonly string[]
  size?: InputSize
  placeholder?: string
  /** The typed address submits under this name. */
  name?: string
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  /** Marks the value as wrong with `aria-invalid`. Pair it with a message linked through `aria-describedby`. */
  invalid?: boolean
  /** Shows a button that empties the field. */
  clearable?: boolean
  /** Accessible name of the clear button. */
  clearLabel?: string
  /** Applies to the bordered group around the input. */
  className?: string
  "aria-label"?: string
  "aria-describedby"?: string
}
