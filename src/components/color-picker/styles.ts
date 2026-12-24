import { cx } from "../shared/class-name"
import control from "../shared/control.module.css"
import field from "../shared/field.module.css"
import css from "./color-picker.module.css"

export const colorPickerStyles = {
  root: css.root,
  area: css.area,
  areaThumb: cx(css.thumb, css.areaThumb),
  sliderControl: css.sliderControl,
  sliderTrack: css.sliderTrack,
  sliderThumb: css.thumb,
  input: cx(field.surface, field.states, css.input),
  swatch: cx(css.color, css.swatch),
  swatches: css.swatches,
  swatchItem: cx(css.color, css.swatchItem),
  eyeDropper: cx(control.button, css.eyeDropper),
}
