import { cx } from "../shared/class-name"
import field from "../shared/field.module.css"
import css from "./field.module.css"

export const fieldStyles = {
  root: css.root,
  label: field.label,
  control: cx(field.surface, field.states, field.input),
  description: css.description,
  error: css.error,
  set: css.set,
  legend: css.legend,
  group: css.group,
}
