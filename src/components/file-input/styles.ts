import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import css from "./file-input.module.css"

export const fileInputStyles = {
  root: css.root,
  control: css.control,
  dropzone: css.dropzone,
  trigger: cx(control.button, css.trigger),
  list: css.list,
  item: css.item,
  name: css.name,
  size: css.size,
  remove: cx(control.iconButton, css.remove),
}
