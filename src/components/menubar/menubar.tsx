import { Menubar as Base } from "@base-ui/react/menubar"
import { part } from "../shared/part"
import { menubarStyles as css } from "./styles"

export const Menubar = part(Base, "menubar", css.root)
