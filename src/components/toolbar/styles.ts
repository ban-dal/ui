import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import field from "../shared/field.module.css"
import css from "./toolbar.module.css"

export const toolbarStyles = {
  root: css.root,
  group: css.group,
  button: cx(control.button, control.touch, css.button),
  link: cx(control.button, css.link),
  input: cx(field.surface, field.states, field.input, css.input),
  separator: css.separator,
}
