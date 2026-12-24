import { Checkbox as Base } from "@base-ui/react/checkbox"
import { CheckboxGroup as BaseGroup } from "@base-ui/react/checkbox-group"
import { part } from "../shared/part"
import { resettable } from "../shared/resettable"
import { checkboxStyles as css } from "./styles"

export const Checkbox = part(
  resettable(Base.Root, { prop: "checked", empty: () => false }),
  "checkbox",
  css.root,
)
export const CheckboxIndicator = part(Base.Indicator, "checkbox-indicator", css.indicator)
export const CheckboxGroup = part(
  resettable(BaseGroup, { empty: () => [] }),
  "checkbox-group",
  css.group,
)
