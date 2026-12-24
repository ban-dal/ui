import { Radio as Base } from "@base-ui/react/radio"
import { RadioGroup as BaseGroup } from "@base-ui/react/radio-group"
import type { ComponentProps } from "react"
import { mergeClassName } from "../shared/class-name"
import { part } from "../shared/part"
import { resettable } from "../shared/resettable"
import { radioStyles as css } from "./styles"

const Group = resettable(BaseGroup, { empty: () => null })

export function RadioGroup<Value = string>(props: BaseGroup.Props<Value>) {
  return (
    <Group
      data-slot="radio-group"
      {...(props as ComponentProps<typeof BaseGroup>)}
      className={mergeClassName(css.group, props.className)}
    />
  )
}
export const Radio = part(Base.Root, "radio", css.root)
export const RadioIndicator = part(Base.Indicator, "radio-indicator", css.indicator)
