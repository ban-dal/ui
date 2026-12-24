import { Slider as Base } from "@base-ui/react/slider"
import field from "../shared/field.module.css"
import { part } from "../shared/part"
import { resettable } from "../shared/resettable"
import css from "./slider.module.css"

export const Slider = part(
  resettable(Base.Root, { empty: ({ min = 0 }) => min }),
  "slider",
  css.root,
)
export const SliderLabel = part(Base.Label, "slider-label", field.label)
export const SliderValue = part(Base.Value, "slider-value", field.value)
export const SliderControl = part(Base.Control, "slider-control", css.control)
export const SliderTrack = part(Base.Track, "slider-track", css.track)
export const SliderIndicator = part(Base.Indicator, "slider-indicator", css.indicator)
export const SliderThumb = part(Base.Thumb, "slider-thumb", css.thumb)
