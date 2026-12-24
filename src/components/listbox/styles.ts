import { cx } from "../shared/class-name"
import field from "../shared/field.module.css"
import glyph from "../shared/glyph.module.css"
import popup from "../shared/popup.module.css"
import css from "./listbox.module.css"

export const listboxStyles = {
  label: field.label,
  list: css.list,
  item: cx(popup.item, css.item),
  itemIndicator: cx(glyph.check, popup.itemIndicator),
  groupLabel: popup.groupLabel,
}
