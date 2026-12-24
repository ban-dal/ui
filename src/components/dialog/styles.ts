import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import css from "./dialog.module.css"

export const dialogStyles = {
  trigger: cx(control.button, control.touch),
  close: cx(control.button, control.touch),
  backdrop: css.backdrop,
  content: css.content,
  title: css.title,
  description: css.description,
}
