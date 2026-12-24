import { Toggle as Base } from "@base-ui/react/toggle"
import { ToggleGroup as BaseGroup } from "@base-ui/react/toggle-group"
import { mergeClassName } from "../shared/class-name"
import { part } from "../shared/part"
import { toggleStyles as css } from "./styles"
import type { ToggleIconProps } from "./types"

export const Toggle = part(Base, "toggle", css.root)
export const ToggleGroup = part(BaseGroup, "toggle-group", css.group)

export function ToggleIcon({ variant, ...props }: ToggleIconProps) {
  return (
    <span
      data-slot="toggle-icon"
      data-variant={variant}
      {...props}
      className={mergeClassName(css.icon, props.className)}
    />
  )
}
