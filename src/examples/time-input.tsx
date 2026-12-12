import { Field, FieldLabel, TimeInput } from "../index"
export default function Example() {
  return (
    <>
      <Field>
        <FieldLabel>시작 시간</FieldLabel>
        <TimeInput defaultValue="09:30" />
      </Field>
    </>
  )
}
