import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogBackdrop,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogClose,
} from "../index"
export default function Example() {
  return (
    <>
      <AlertDialog>
        <AlertDialogTrigger>일정 취소</AlertDialogTrigger>
        <AlertDialogBackdrop />
        <AlertDialogContent>
          <AlertDialogTitle>일정을 취소할까요?</AlertDialogTitle>
          <AlertDialogDescription>수요일 오후 2시 · 회의실 A</AlertDialogDescription>
          <AlertDialogClose>돌아가기</AlertDialogClose>
          <AlertDialogClose value="confirm">취소 확인</AlertDialogClose>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
