import { Field, FieldLabel, Textarea } from "../../index"
export default function Example() {
  return (
    <>
      <Field>
        <FieldLabel>회의 메모</FieldLabel>
        <Textarea placeholder="논의할 내용을 입력하세요" autoResize rows={2} />
      </Field>
    </>
  )
}
