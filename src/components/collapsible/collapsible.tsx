import { Collapsible as Base } from "@base-ui/react/collapsible"
import { part } from "../shared/part"
import { collapsibleStyles as css } from "./styles"

export const Collapsible = part(Base.Root, "collapsible")
export const CollapsibleTrigger = part(Base.Trigger, "collapsible-trigger", css.trigger)
export const CollapsiblePanel = part(Base.Panel, "collapsible-panel", css.panel)
