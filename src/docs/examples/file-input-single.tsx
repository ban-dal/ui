import { FileInput, FileInputList, FileInputTrigger } from "../../index"

export default function Example() {
  return (
    <FileInput accept="image/*" maxFiles={1}>
      <FileInputTrigger>프로필 사진 선택</FileInputTrigger>
      <FileInputList />
    </FileInput>
  )
}
