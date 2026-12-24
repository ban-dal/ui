import { cx } from "../shared/class-name"
import field from "../shared/field.module.css"
import css from "./input.module.css"
import type { InputSize } from "./types"

export function inputGroupClassName(size: InputSize = "md", className?: string) {
  return cx(field.surface, field.states, css.group, css[size], className)
}

export const inputClassName = cx(field.text, css.input)
export const inputAddonClassName = css.addon
export const inputClearClassName = css.clear
export const inputIconClassName = css.icon
