import { Accordion as Base } from "@base-ui/react/accordion"
import { part } from "../shared/part"
import { accordionStyles as css } from "./styles"

export const Accordion = part(Base.Root, "accordion", css.root)
export const AccordionItem = part(Base.Item, "accordion-item", css.item)
export const AccordionHeader = part(Base.Header, "accordion-header", css.header)
export const AccordionTrigger = part(Base.Trigger, "accordion-trigger", css.trigger)
export const AccordionPanel = part(Base.Panel, "accordion-panel", css.panel)
