import { calendarStyles } from "../calendar/styles"
import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import popup from "../shared/popup.module.css"
import css from "./date-picker.module.css"

export const datePickerStyles = {
  root: css.root,
  input: css.input,
  trigger: cx(control.iconButton, css.trigger),
  hint: css.hint,
  content: cx(popup.surface, popup.grow, calendarStyles.root, css.content),
  positioner: popup.positioner,
}
