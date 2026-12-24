import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import disclosure from "../shared/disclosure.module.css"
import glyph from "../shared/glyph.module.css"
import css from "./collapsible.module.css"

export const collapsibleStyles = {
  trigger: cx(disclosure.trigger, glyph.chevron, control.touch, css.trigger),
  panel: disclosure.panel,
}
