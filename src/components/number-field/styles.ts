import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import field from "../shared/field.module.css"
import css from "./number-field.module.css"

export const numberFieldStyles = {
  root: css.root,
  scrubArea: css.scrubArea,
  group: cx(field.surface, field.states, css.group),
  decrement: cx(control.button, css.step),
  increment: cx(control.button, css.step),
  input: cx(field.text, css.input),
}
