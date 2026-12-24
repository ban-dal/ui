import css from "./pagination.module.css"

export const paginationClassName = (className?: string) =>
  [css.root, className].filter(Boolean).join(" ")
