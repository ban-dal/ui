import { cx } from "../shared/class-name"
import field from "../shared/field.module.css"
import css from "./textarea.module.css"

export const textareaStyles = {
  root: cx(field.input, field.states, css.root),
}
