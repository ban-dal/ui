import { Tooltip as Base } from "@base-ui/react/tooltip"
import { mergeClassName } from "../shared/class-name"
import { part } from "../shared/part"
import { splitPlacement } from "../shared/placement"
import { tooltipStyles as css } from "./styles"
import type { TooltipContentProps } from "./types"

/** 감싼 툴팁끼리 지연 시간을 공유한다. 하나가 열린 뒤 옆으로 옮기면 다음 툴팁은 바로 열린다. */
export const TooltipProvider = Base.Provider
export const Tooltip = Base.Root
export const TooltipTrigger = part(Base.Trigger, "tooltip-trigger", css.trigger)
export const TooltipArrow = part(Base.Arrow, "tooltip-arrow")

export function TooltipContent(props: TooltipContentProps) {
  const { container, positioner, popup } = splitPlacement(props)
  return (
    <Base.Portal container={container}>
      <Base.Positioner data-slot="positioner" {...positioner} className={css.positioner}>
        <Base.Popup
          data-slot="tooltip-content"
          {...popup}
          className={mergeClassName(css.content, popup.className)}
        />
      </Base.Positioner>
    </Base.Portal>
  )
}
