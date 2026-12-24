import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import css from "./radio.module.css"

export const radioStyles = {
  root: cx(control.choice, css.root),
  indicator: css.indicator,
  group: control.choiceGroup,
}
