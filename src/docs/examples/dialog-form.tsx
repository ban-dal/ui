import { useState } from "react"
import {
  Input,
  Button,
  Dialog,
  DialogTrigger,
  DialogBackdrop,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "../../index"
export default function Example() {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("디자인 리뷰")
  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger>이름 변경</DialogTrigger>
        <DialogBackdrop />
        <DialogContent>
          <DialogTitle>일정 이름</DialogTitle>
          <DialogDescription>목록에 표시할 이름을 입력하세요.</DialogDescription>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setTitle(String(new FormData(e.currentTarget).get("title")))
              setOpen(false)
            }}
          >
            <Input name="title" aria-label="일정 이름" defaultValue={title} required />
            <Button type="submit">저장</Button>
          </form>
          <DialogClose>취소</DialogClose>
        </DialogContent>
      </Dialog>
      <output>{title}</output>
    </>
  )
}
