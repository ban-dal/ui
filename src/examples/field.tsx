import { Field, FieldLabel, Input, FieldDescription } from "../index"
export default function Example() {
  return (
    <>
      <Field>
        <FieldLabel>표시 이름</FieldLabel>
        <Input placeholder="김도현" />
        <FieldDescription>다른 참여자에게 표시되는 이름입니다.</FieldDescription>
      </Field>
    </>
  )
}
