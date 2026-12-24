import { Dialog as Base } from "@base-ui/react/dialog"
import { mergeClassName } from "../shared/class-name"
import { part } from "../shared/part"
import { dialogStyles as css } from "./styles"
import type { DialogBackdropProps, DialogContentProps } from "./types"

export const Dialog = Base.Root
export const DialogTrigger = part(Base.Trigger, "dialog-trigger", css.trigger)
export const DialogTitle = part(Base.Title, "dialog-title", css.title)
export const DialogDescription = part(Base.Description, "dialog-description", css.description)
export const DialogClose = part(Base.Close, "dialog-close", css.close)

export function DialogBackdrop({ container, ...props }: DialogBackdropProps) {
  return (
    <Base.Portal container={container}>
      <Base.Backdrop
        data-slot="dialog-backdrop"
        {...props}
        className={mergeClassName(css.backdrop, props.className)}
      />
    </Base.Portal>
  )
}

export function DialogContent({ container, ...props }: DialogContentProps) {
  return (
    <Base.Portal container={container}>
      <Base.Popup
        data-slot="dialog-content"
        {...props}
        className={mergeClassName(css.content, props.className)}
      />
    </Base.Portal>
  )
}
