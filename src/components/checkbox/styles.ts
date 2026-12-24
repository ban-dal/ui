import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import glyph from "../shared/glyph.module.css"
import css from "./checkbox.module.css"

export const checkboxStyles = {
  root: cx(control.choice, css.root),
  indicator: cx(glyph.check, css.indicator),
  group: control.choiceGroup,
}
