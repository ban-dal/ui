import { RichTextEditor } from "../../index"
export default function Example() {
  return (
    <>
      <RichTextEditor
        readOnly
        label="회의 메모"
        defaultValue={{
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [{ type: "text", text: "이번 회의의 안건은 다음 분기 일정입니다." }],
            },
          ],
        }}
      />
    </>
  )
}
