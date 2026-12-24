import type { AlertDialog } from "@base-ui/react/alert-dialog"
import type { ComponentProps } from "react"

export interface AlertDialogContentProps extends ComponentProps<typeof AlertDialog.Popup> {
  /** 대화상자를 렌더링할 부모 요소입니다. 생략하면 body를 사용합니다. */
  container?: AlertDialog.Portal.Props["container"]
}
