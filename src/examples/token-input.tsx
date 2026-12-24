import { Field, FieldDescription, FieldLabel, TokenInput } from "../index"

export default function Example() {
  return (
    <Field>
      <FieldLabel>태그</FieldLabel>
      <TokenInput name="tags" defaultValue={["디자인", "리뷰"]} placeholder="태그 입력" />
      <FieldDescription>Enter나 쉼표로 추가합니다.</FieldDescription>
    </Field>
  )
}
