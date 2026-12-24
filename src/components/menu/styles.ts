import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import glyph from "../shared/glyph.module.css"
import popup from "../shared/popup.module.css"
import css from "./menu.module.css"

export const menuStyles = {
  trigger: cx(control.button, control.touch),
  item: popup.item,
  checkboxItem: cx(popup.item, css.checkItem),
  radioItem: cx(popup.item, css.checkItem),
  itemIndicator: cx(glyph.check, css.itemIndicator),
  groupLabel: popup.groupLabel,
  separator: popup.separator,
  subTrigger: cx(popup.item, glyph.chevron, css.subTrigger),
  input: popup.search,
  empty: popup.empty,
  list: popup.list,
  shortcut: popup.shortcut,
  content: cx(popup.surface, popup.grow),
  positioner: popup.positioner,
}
