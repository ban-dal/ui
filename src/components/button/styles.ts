import css from "./button.module.css"
import type { ButtonSize, ButtonVariant } from "./types"

export const buttonLabelClassName = css.label
export const buttonSpinnerClassName = css.spinner

export function buttonClassName(
  variant: ButtonVariant = "default",
  size: ButtonSize = "md",
  className?: string,
) {
  return [css.button, css[variant], css[size], className].filter(Boolean).join(" ")
}
