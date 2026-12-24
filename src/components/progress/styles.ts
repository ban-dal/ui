import { cx } from "../shared/class-name"
import field from "../shared/field.module.css"
import gauge from "../shared/gauge.module.css"
import css from "./progress.module.css"

export const progressStyles = {
  root: gauge.root,
  label: field.label,
  value: field.value,
  track: gauge.track,
  indicator: cx(gauge.indicator, css.indicator),
}
