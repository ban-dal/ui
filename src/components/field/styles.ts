import { cx } from "../shared/class-name"
import field from "../shared/field.module.css"
import css from "./field.module.css"

export const fieldStyles = {
  root: css.root,
  label: field.label,
  control: cx(field.input, field.states),
  description: css.description,
  error: css.error,
  set: css.set,
  legend: css.legend,
  group: css.group,
}
