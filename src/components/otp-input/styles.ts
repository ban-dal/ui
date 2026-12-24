import { cx } from "../shared/class-name"
import field from "../shared/field.module.css"
import css from "./otp-input.module.css"

export const otpInputStyles = {
  root: css.root,
  group: css.group,
  slot: cx(field.surface, field.states, css.slot),
  separator: css.separator,
}
