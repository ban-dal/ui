import type { Menu as Base } from "@base-ui/react/menu"
import type { ComponentProps } from "react"
import type { PlacementProps } from "../shared/placement"

export interface MenuContentProps extends PlacementProps, ComponentProps<typeof Base.Popup> {}
