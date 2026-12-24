import type { Tooltip as Base } from "@base-ui/react/tooltip"
import type { ComponentProps } from "react"
import type { PlacementProps } from "../shared/placement"

export interface TooltipContentProps extends PlacementProps, ComponentProps<typeof Base.Popup> {}
