import type { HTMLAttributes, ReactNode } from "react"

export const inputSizes = ["sm", "md", "lg"] as const
export const inputTypes = ["text", "email", "password", "search", "tel", "url"] as const

export type InputSize = (typeof inputSizes)[number]
export type InputType = (typeof inputTypes)[number]

export interface InputProps {
  size?: InputSize
  type?: InputType
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  name?: string
  id?: string
  autoComplete?: string
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"]
  maxLength?: number
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  /** Marks the value as wrong with `aria-invalid`. Pair it with a message linked through `aria-describedby`. */
  invalid?: boolean
  /** Text or an icon before the input. Pressing it focuses the input; it is not part of the value. */
  startAddon?: ReactNode
  /** Text or an icon after the input. Pressing it focuses the input; it is not part of the value. */
  endAddon?: ReactNode
  /** Shows a button that empties the input while it holds text and is editable. */
  clearable?: boolean
  /** Accessible name of the clear button. */
  clearLabel?: string
  /** Applies to the bordered group around the input. */
  className?: string
  "aria-label"?: string
  "aria-describedby"?: string
}
