import { useState } from "react"
import { Button, ToastRegion, createToastManager } from "../index"

export default function Example() {
  const [toasts] = useState(createToastManager)
  return (
    <>
      <Button
        onClick={() => {
          toasts.add({ title: "저장 완료", description: "일정을 저장했습니다." })
        }}
      >
        알림 표시
      </Button>
      <ToastRegion toastManager={toasts} />
    </>
  )
}
