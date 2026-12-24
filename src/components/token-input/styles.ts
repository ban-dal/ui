import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import field from "../shared/field.module.css"
import css from "./token-input.module.css"

export const tokenInputStyles = {
  root: cx(field.surface, field.states, css.root),
  token: css.token,
  label: css.label,
  remove: cx(control.iconButton, css.remove),
  editor: cx(field.text, css.editor),
}
