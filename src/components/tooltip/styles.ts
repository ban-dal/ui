import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import popup from "../shared/popup.module.css"
import css from "./tooltip.module.css"

export const tooltipStyles = {
  trigger: cx(control.button, control.touch),
  content: css.content,
  positioner: popup.positioner,
}
