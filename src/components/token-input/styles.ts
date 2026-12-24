import { cx } from "../shared/class-name"
import field from "../shared/field.module.css"
import css from "./token-input.module.css"

export const tokenInputClassName = (className?: string) =>
  cx(field.surface, field.states, css.root, className)
export const tokenInputEditorClassName = field.text
