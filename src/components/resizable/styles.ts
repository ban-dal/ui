import css from "./resizable.module.css"

export const resizableClassName = (className?: string) =>
  [css.root, className].filter(Boolean).join(" ")
