import type { Dialog } from "@base-ui/react/dialog"
import type { ComponentProps } from "react"

export interface DialogContentProps extends ComponentProps<typeof Dialog.Popup> {
  /** 대화상자를 렌더링할 부모 요소입니다. 생략하면 body를 사용합니다. */
  container?: Dialog.Portal.Props["container"]
}
