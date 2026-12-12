import { useState, useEffect } from "react"
import { X } from "lucide-react"
import {
  Button,
  ToastRegion,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  createToaster,
} from "../index"
export default function Example() {
  const [notify] = useState(() => createToaster())
  useEffect(
    () => () => {
      notify.dismiss()
    },
    [notify],
  )
  return (
    <>
      <>
        <Button
          onClick={() => {
            notify("저장 완료", { description: "일정을 저장했습니다." })
          }}
        >
          알림 표시
        </Button>
        <ToastRegion toaster={notify}>
          {() => (
            <Toast>
              <div data-slot="stack">
                <ToastTitle />
                <ToastDescription />
              </div>
              <ToastClose aria-label="닫기">
                <X aria-hidden />
              </ToastClose>
            </Toast>
          )}
        </ToastRegion>
      </>
    </>
  )
}
