import { ContextMenu as Base } from "@base-ui/react/context-menu"
import { part } from "../shared/part"

/** 오른쪽 클릭이나 길게 누르기로 연다. 안쪽에는 MenuContent와 MenuItem을 그대로 쓴다. */
export const ContextMenu = Base.Root
export const ContextMenuTrigger = part(Base.Trigger, "context-menu-trigger")
