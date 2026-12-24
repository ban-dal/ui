import { Switch as Base } from "@base-ui/react/switch"
import { part } from "../shared/part"
import { resettable } from "../shared/resettable"
import { switchStyles as css } from "./styles"

export const Switch = part(
  resettable(Base.Root, { prop: "checked", empty: () => false }),
  "switch",
  css.root,
)
export const SwitchThumb = part(Base.Thumb, "switch-thumb", css.thumb)
