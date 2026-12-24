import css from "./timeline.module.css"

export const timelineClassName = (className?: string) =>
  [css.root, className].filter(Boolean).join(" ")
