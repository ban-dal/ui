import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import css from "./toggle.module.css"

export const toggleStyles = {
  root: cx(control.button, control.touch, css.root),
  group: css.group,
  icon: css.icon,
}
