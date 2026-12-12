import { RichTextEditor } from "../index"
export default function Example() {
  return (
    <>
      <RichTextEditor
        label="회의 메모"
        defaultValue={{
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [{ type: "text", text: "여기를 선택하고 서식을 적용해 보세요." }],
            },
          ],
        }}
      />
    </>
  )
}
