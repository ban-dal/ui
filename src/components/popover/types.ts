import type { Popover as Base } from "@base-ui/react/popover"
import type { ComponentProps } from "react"
import type { PlacementProps } from "../shared/placement"

export interface PopoverContentProps extends PlacementProps, ComponentProps<typeof Base.Popup> {}
