import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import css from "./toast.module.css"

export const toastStyles = {
  region: css.region,
  root: css.root,
  body: css.body,
  title: css.title,
  description: css.description,
  action: cx(control.button, css.action),
  close: cx(control.iconButton, control.touch, css.close),
}
