import css from "./carousel.module.css"

export const carouselClassName = (className?: string) =>
  [css.root, className].filter(Boolean).join(" ")
