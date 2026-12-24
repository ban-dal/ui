import { AlertDialog as Base } from "@base-ui/react/alert-dialog"
import { dialogStyles as css } from "../dialog/styles"
import { mergeClassName } from "../shared/class-name"
import { part } from "../shared/part"
import type { AlertDialogBackdropProps, AlertDialogContentProps } from "./types"

export const AlertDialog = Base.Root
export const AlertDialogTrigger = part(Base.Trigger, "alert-dialog-trigger", css.trigger)
export const AlertDialogTitle = part(Base.Title, "alert-dialog-title", css.title)
export const AlertDialogDescription = part(
  Base.Description,
  "alert-dialog-description",
  css.description,
)
export const AlertDialogClose = part(Base.Close, "alert-dialog-close", css.close)

export function AlertDialogBackdrop({ container, ...props }: AlertDialogBackdropProps) {
  return (
    <Base.Portal container={container}>
      <Base.Backdrop
        data-slot="alert-dialog-backdrop"
        {...props}
        className={mergeClassName(css.backdrop, props.className)}
      />
    </Base.Portal>
  )
}

export function AlertDialogContent({ container, ...props }: AlertDialogContentProps) {
  return (
    <Base.Portal container={container}>
      <Base.Popup
        data-slot="alert-dialog-content"
        {...props}
        className={mergeClassName(css.content, props.className)}
      />
    </Base.Portal>
  )
}
