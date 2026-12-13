import { useState, useEffect } from "react"
import { X } from "lucide-react"
import {
  Button,
  ToastRegion,
  Toast,
  ToastTitle,
  ToastAction,
  ToastDescription,
  ToastClose,
  createToaster,
} from "../../index"
export default function Example() {
  const [archived, setArchived] = useState(false)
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
            setArchived(true)
            notify("보관함으로 옮겼습니다", {
              action: { label: "실행 취소", onAction: () => setArchived(false) },
            })
          }}
        >
          보관
        </Button>
        <output>{archived ? "보관됨" : "받은 편지함"}</output>
        <ToastRegion toaster={notify}>
          {() => (
            <Toast>
              <div data-slot="stack">
                <ToastTitle />
                <ToastDescription />
              </div>
              <ToastAction />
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
