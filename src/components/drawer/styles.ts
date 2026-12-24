import { dialogStyles } from "../dialog/styles"
import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import css from "./drawer.module.css"

export const drawerStyles = {
  trigger: cx(control.button, control.touch),
  close: cx(control.button, control.touch),
  title: dialogStyles.title,
  description: dialogStyles.description,
  backdrop: css.backdrop,
  viewport: css.viewport,
  content: css.content,
  body: css.body,
  handle: css.handle,
}
