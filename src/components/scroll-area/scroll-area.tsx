import { ScrollArea as Base } from "@base-ui/react/scroll-area"
import { part } from "../shared/part"
import { scrollAreaStyles as css } from "./styles"

export const ScrollArea = part(Base.Root, "scroll-area", css.root)
export const ScrollAreaViewport = part(Base.Viewport, "scroll-area-viewport", css.viewport)
export const ScrollAreaContent = part(Base.Content, "scroll-area-content", css.content)
export const ScrollAreaScrollbar = part(Base.Scrollbar, "scroll-area-scrollbar", css.scrollbar)
export const ScrollAreaThumb = part(Base.Thumb, "scroll-area-thumb", css.thumb)
export const ScrollAreaCorner = part(Base.Corner, "scroll-area-corner")
