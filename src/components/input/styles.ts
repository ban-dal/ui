import css from "./input.module.css"
import type { InputSize } from "./types"

export function inputGroupClassName(size: InputSize = "md", className?: string) {
  return [css.group, css[size], className].filter(Boolean).join(" ")
}

export const inputClassName = css.input
export const inputAddonClassName = css.addon
export const inputClearClassName = css.clear
export const inputIconClassName = css.icon
