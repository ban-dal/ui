import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import css from "./carousel.module.css"

export const carouselStyles = {
  root: css.root,
  viewport: css.viewport,
  content: css.content,
  item: css.item,
  previous: cx(control.button, css.step),
  next: cx(control.button, css.step, css.next),
  indicatorGroup: css.indicatorGroup,
  indicator: css.indicator,
}
