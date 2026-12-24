import { NumberField as Base } from "@base-ui/react/number-field"
import { part } from "../shared/part"
import { resettable } from "../shared/resettable"
import { numberFieldStyles as css } from "./styles"

export const NumberField = part(
  resettable(Base.Root, { empty: () => null }),
  "number-field",
  css.root,
)
export const NumberFieldScrubArea = part(Base.ScrubArea, "number-field-scrub-area", css.scrubArea)
export const NumberFieldScrubAreaCursor = part(
  Base.ScrubAreaCursor,
  "number-field-scrub-area-cursor",
  undefined,
)
export const NumberFieldGroup = part(Base.Group, "number-field-group", css.group)
export const NumberFieldDecrement = part(Base.Decrement, "number-field-decrement", css.decrement)
export const NumberFieldInput = part(Base.Input, "number-field-input", css.input)
export const NumberFieldIncrement = part(Base.Increment, "number-field-increment", css.increment)
