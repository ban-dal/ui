import { useState } from "react"
import { FileInput, FileInputDropzone, FileInputList, FileInputTrigger } from "../index"

const reasons = {
  type: "PDF와 이미지만 첨부할 수 있습니다.",
  size: "파일 하나는 5MB까지 첨부할 수 있습니다.",
  count: "파일은 3개까지 첨부할 수 있습니다.",
  invalid: "첨부할 수 없는 파일입니다.",
}

export default function Example() {
  const [error, setError] = useState("")
  return (
    <div data-slot="stack">
      <FileInput
        name="attachments"
        accept=".pdf,image/*"
        maxFiles={3}
        maxSize={5_000_000}
        onValueChange={() => setError("")}
        onReject={([{ file, reason }]) => setError(file.name + " · " + reasons[reason])}
      >
        <FileInputDropzone>
          <p>PDF나 이미지를 끌어다 놓으세요</p>
          <p>3개까지, 파일마다 5MB 이하</p>
          <FileInputTrigger>파일 선택</FileInputTrigger>
        </FileInputDropzone>
        <FileInputList />
      </FileInput>
      <p role="alert" className="m-0 text-error empty:hidden">
        {error}
      </p>
    </div>
  )
}
