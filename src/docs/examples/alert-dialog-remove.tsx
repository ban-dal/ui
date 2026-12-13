import { useState } from "react"
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogBackdrop,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogClose,
} from "../../index"
export default function Example() {
  const [deleted, setDeleted] = useState(false)
  return (
    <>
      <AlertDialog>
        <AlertDialogTrigger>파일 삭제</AlertDialogTrigger>
        <AlertDialogBackdrop />
        <AlertDialogContent>
          <AlertDialogTitle>초안을 삭제할까요?</AlertDialogTitle>
          <AlertDialogDescription>삭제한 초안은 복구할 수 없습니다.</AlertDialogDescription>
          <AlertDialogClose>돌아가기</AlertDialogClose>
          <AlertDialogClose value="confirm" onClick={() => setDeleted(true)}>
            삭제
          </AlertDialogClose>
        </AlertDialogContent>
      </AlertDialog>
      <output>{deleted ? "초안 삭제됨" : "초안 1개"}</output>
    </>
  )
}
