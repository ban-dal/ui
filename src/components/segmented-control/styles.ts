import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import css from "./segmented-control.module.css"

export const segmentedControlStyles = {
  root: css.root,
  item: cx(control.touch, css.item),
  indicator: css.indicator,
}
