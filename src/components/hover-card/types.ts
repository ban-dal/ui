import type { PreviewCard as Base } from "@base-ui/react/preview-card"
import type { ComponentProps } from "react"
import type { PlacementProps } from "../shared/placement"

export interface HoverCardContentProps extends PlacementProps, ComponentProps<typeof Base.Popup> {}
