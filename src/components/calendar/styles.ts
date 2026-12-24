import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import field from "../shared/field.module.css"
import css from "./calendar.module.css"

export const calendarStyles = {
  root: css.root,
  heading: css.heading,
  grid: css.grid,
  weekday: css.weekday,
  day: css.day,
  header: css.header,
  select: cx(field.surface, field.states),
  hidden: css.hidden,
  trigger: css.trigger,
  done: css.done,
  previous: cx(control.iconButton, css.page),
  next: cx(control.iconButton, css.page),
}
