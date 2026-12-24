import css from "./token-input.module.css"

export const tokenInputClassName = (className?: string) =>
  [css.root, className].filter(Boolean).join(" ")
