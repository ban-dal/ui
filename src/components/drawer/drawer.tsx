import { Drawer as Base } from "@base-ui/react/drawer"
import { createContext, use, type ComponentPropsWithRef } from "react"
import { mergeClassName } from "../shared/class-name"
import { part } from "../shared/part"
import { drawerStyles as css } from "./styles"
import type { DrawerBackdropProps, DrawerContentProps, DrawerProps, DrawerSide } from "./types"

const directions = { top: "up", bottom: "down", left: "left", right: "right" } as const
const SideContext = createContext<DrawerSide>("bottom")

export function Drawer({ side = "bottom", ...props }: DrawerProps) {
  return (
    <SideContext value={side}>
      <Base.Root swipeDirection={directions[side]} {...props} />
    </SideContext>
  )
}
export const DrawerTrigger = part(Base.Trigger, "drawer-trigger", css.trigger)
export const DrawerTitle = part(Base.Title, "drawer-title", css.title)
export const DrawerDescription = part(Base.Description, "drawer-description", css.description)
export const DrawerClose = part(Base.Close, "drawer-close", css.close)

export function DrawerHandle(props: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="drawer-handle"
      aria-hidden
      {...props}
      className={mergeClassName(css.handle, props.className)}
    />
  )
}

export function DrawerBackdrop({ container, ...props }: DrawerBackdropProps) {
  return (
    <Base.Portal container={container}>
      <Base.Backdrop
        data-slot="drawer-backdrop"
        {...props}
        className={mergeClassName(css.backdrop, props.className)}
      />
    </Base.Portal>
  )
}

export function DrawerContent({ container, children, ...props }: DrawerContentProps) {
  const side = use(SideContext)
  return (
    <Base.Portal container={container}>
      <Base.Viewport data-slot="drawer-viewport" className={css.viewport} data-side={side}>
        <Base.Popup
          data-slot="drawer-content"
          data-side={side}
          {...props}
          className={mergeClassName(css.content, props.className)}
        >
          <Base.Content data-slot="drawer-body" className={css.body}>
            {children}
          </Base.Content>
        </Base.Popup>
      </Base.Viewport>
    </Base.Portal>
  )
}
