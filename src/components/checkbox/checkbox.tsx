import { Checkbox as Base } from "@base-ui/react/checkbox"
import { CheckboxGroup as BaseGroup } from "@base-ui/react/checkbox-group"
import { part } from "../shared/part"
import { checkboxStyles as css } from "./styles"

export const Checkbox = part(Base.Root, "checkbox", css.root)
export const CheckboxIndicator = part(Base.Indicator, "checkbox-indicator", css.indicator)
export const CheckboxGroup = part(BaseGroup, "checkbox-group", css.group)
