import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import css from "./tabs.module.css"

export const tabsStyles = {
  root: css.root,
  list: css.list,
  tab: cx(control.touch, css.tab),
  panel: css.panel,
}
