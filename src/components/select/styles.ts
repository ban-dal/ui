import { cx } from "../shared/class-name"
import field from "../shared/field.module.css"
import glyph from "../shared/glyph.module.css"
import popup from "../shared/popup.module.css"
import css from "./select.module.css"

export const selectStyles = {
  label: field.label,
  trigger: cx(field.surface, field.states, glyph.chevron, css.trigger),
  value: css.value,
  clear: css.clear,
  item: cx(popup.item, css.item),
  itemIndicator: cx(glyph.check, popup.itemIndicator, css.itemIndicator),
  itemText: css.itemText,
  itemIcon: css.itemIcon,
  groupLabel: popup.groupLabel,
  separator: popup.separator,
  input: popup.search,
  empty: popup.empty,
  list: popup.list,
  content: cx(popup.surface, css.content),
  positioner: popup.positioner,
}
