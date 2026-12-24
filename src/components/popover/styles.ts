import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import popup from "../shared/popup.module.css"
import css from "./popover.module.css"

export const popoverStyles = {
  trigger: cx(control.button, control.touch),
  close: cx(control.button, control.touch),
  title: css.title,
  description: css.description,
  content: cx(popup.surface, popup.card, css.content),
  positioner: popup.positioner,
}
