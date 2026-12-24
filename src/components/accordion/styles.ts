import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import disclosure from "../shared/disclosure.module.css"
import glyph from "../shared/glyph.module.css"
import css from "./accordion.module.css"

export const accordionStyles = {
  root: css.root,
  item: css.item,
  header: css.header,
  trigger: cx(disclosure.trigger, glyph.chevron, control.touch),
  panel: cx(disclosure.panel, css.panel),
}
