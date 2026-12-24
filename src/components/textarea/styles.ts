import { cx } from "../shared/class-name"
import field from "../shared/field.module.css"
import css from "./textarea.module.css"

export const textareaStyles = {
  root: cx(field.surface, field.states, field.input, css.root),
}
