import { cx } from "../shared/class-name"
import css from "./pagination.module.css"

export const paginationStyles = {
  list: css.list,
  control: cx(css.cell, css.control),
  ellipsis: css.cell,
}
