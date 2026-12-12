import {
  Dialog,
  DialogTrigger,
  DialogBackdrop,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "../index"
export default function Example() {
  return (
    <>
      <Dialog>
        <DialogTrigger>일정 보기</DialogTrigger>
        <DialogBackdrop />
        <DialogContent>
          <DialogTitle>디자인 리뷰</DialogTitle>
          <DialogDescription>수요일 오후 2시 · 회의실 A</DialogDescription>
          <DialogClose>닫기</DialogClose>
        </DialogContent>
      </Dialog>
    </>
  )
}
