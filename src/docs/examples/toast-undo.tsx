import { useState } from "react"
import { Button, ToastRegion, createToastManager } from "../../index"

export default function Example() {
  const [archived, setArchived] = useState(false)
  const [toasts] = useState(createToastManager)

  const archive = () => {
    setArchived(true)
    const id = toasts.add({
      title: "보관함으로 옮겼습니다",
      actionProps: {
        children: "실행 취소",
        onClick: () => {
          setArchived(false)
          toasts.close(id)
        },
      },
    })
  }

  return (
    <>
      <Button onClick={archive}>보관</Button>
      <output>{archived ? "보관됨" : "받은 편지함"}</output>
      <ToastRegion toastManager={toasts} />
    </>
  )
}
