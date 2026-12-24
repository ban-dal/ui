import { Toolbar as Base } from "@base-ui/react/toolbar"
import { part } from "../shared/part"
import { toolbarStyles as css } from "./styles"

export const Toolbar = part(Base.Root, "toolbar", css.root)
export const ToolbarGroup = part(Base.Group, "toolbar-group", css.group)
export const ToolbarButton = part(Base.Button, "toolbar-button", css.button)
export const ToolbarLink = part(Base.Link, "toolbar-link", css.link)
export const ToolbarInput = part(Base.Input, "toolbar-input", css.input)
export const ToolbarSeparator = part(Base.Separator, "toolbar-separator", css.separator)
