import { PreviewCard as Base } from "@base-ui/react/preview-card"
import { mergeClassName } from "../shared/class-name"
import { part } from "../shared/part"
import { splitPlacement } from "../shared/placement"
import { hoverCardStyles as css } from "./styles"
import type { HoverCardContentProps } from "./types"

export const HoverCard = Base.Root
export const HoverCardTrigger = part(Base.Trigger, "hover-card-trigger")
export const HoverCardArrow = part(Base.Arrow, "hover-card-arrow")

export function HoverCardContent(props: HoverCardContentProps) {
  const { container, positioner, popup } = splitPlacement(props)
  return (
    <Base.Portal container={container}>
      <Base.Positioner data-slot="positioner" {...positioner} className={css.positioner}>
        <Base.Popup
          data-slot="hover-card-content"
          {...popup}
          className={mergeClassName(css.content, popup.className)}
        />
      </Base.Positioner>
    </Base.Portal>
  )
}
