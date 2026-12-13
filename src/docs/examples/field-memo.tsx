import { Field, FieldLabel, Textarea, FieldDescription } from "../../index"
export default function Example() {
  return (
    <>
      <Field>
        <FieldLabel>소개</FieldLabel>
        <Textarea rows={3} placeholder="팀에서 맡은 역할" />
        <FieldDescription>다른 참여자에게 표시되는 이름입니다.</FieldDescription>
      </Field>
    </>
  )
}
