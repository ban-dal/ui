import { Avatar as Base } from "@base-ui/react/avatar"
import { part } from "../shared/part"
import css from "./avatar.module.css"

export const Avatar = part(Base.Root, "avatar", css.root)
export const AvatarImage = part(Base.Image, "avatar-image", css.image)
export const AvatarFallback = part(Base.Fallback, "avatar-fallback")
