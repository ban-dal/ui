import { useState } from "react"

import { RichTextEditor, Button, type RichTextEditorProps } from "../../index"
export default function Example() {
  const [draft, setDraft] = useState<RichTextEditorProps["defaultValue"]>({
    type: "doc",
    content: [{ type: "paragraph" }],
  })
  const [saved, setSaved] = useState(draft)
  const [revision, setRevision] = useState(0)
  return (
    <>
      <RichTextEditor key={revision} label="초안" defaultValue={saved} onValueChange={setDraft} />
      <Button onClick={() => setSaved(draft)}>저장</Button>
      <Button
        variant="outline"
        onClick={() => {
          setDraft(saved)
          setRevision((v) => v + 1)
        }}
      >
        복원
      </Button>
      <output style={{ overflowWrap: "anywhere", maxWidth: "100%" }}>
        {JSON.stringify(saved)}
      </output>
    </>
  )
}
