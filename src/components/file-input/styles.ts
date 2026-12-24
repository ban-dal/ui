import css from "./file-input.module.css"

export const fileInputClassName = (className?: string) =>
  [css.root, className].filter(Boolean).join(" ")
