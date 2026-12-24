import { Popover as Base } from "@base-ui/react/popover"
import { mergeClassName } from "../shared/class-name"
import { part } from "../shared/part"
import { splitPlacement } from "../shared/placement"
import { popoverStyles as css } from "./styles"
import type { PopoverContentProps } from "./types"

export const Popover = Base.Root
export const PopoverTrigger = part(Base.Trigger, "popover-trigger", css.trigger)
export const PopoverTitle = part(Base.Title, "popover-title", css.title)
export const PopoverDescription = part(Base.Description, "popover-description", css.description)
export const PopoverClose = part(Base.Close, "popover-close", css.close)
export const PopoverArrow = part(Base.Arrow, "popover-arrow")

export function PopoverContent(props: PopoverContentProps) {
  const { container, positioner, popup } = splitPlacement(props)
  return (
    <Base.Portal container={container}>
      <Base.Positioner data-slot="positioner" {...positioner} className={css.positioner}>
        <Base.Popup
          data-slot="popover-content"
          {...popup}
          className={mergeClassName(css.content, popup.className)}
        />
      </Base.Positioner>
    </Base.Portal>
  )
}
