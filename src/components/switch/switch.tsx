import { Switch as Base } from "@base-ui/react/switch"
import { part } from "../shared/part"
import { switchStyles as css } from "./styles"

export const Switch = part(Base.Root, "switch", css.root)
export const SwitchThumb = part(Base.Thumb, "switch-thumb", css.thumb)
