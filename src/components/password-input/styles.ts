import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import field from "../shared/field.module.css"
import css from "./password-input.module.css"

export const passwordInputStyles = {
  root: cx(field.surface, field.states, field.frame, css.root),
  control: cx(field.text, css.control),
  toggle: cx(control.iconButton, css.toggle),
  toggleIndicator: css.toggleIndicator,
}
