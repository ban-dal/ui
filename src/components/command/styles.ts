import { cx } from "../shared/class-name"
import popup from "../shared/popup.module.css"
import css from "./command.module.css"

export const commandStyles = {
  root: css.root,
  input: cx(popup.search, css.input),
  list: css.list,
  item: popup.item,
  groupLabel: popup.groupLabel,
  empty: cx(popup.empty, css.empty),
  separator: popup.separator,
  shortcut: popup.shortcut,
}
