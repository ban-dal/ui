import { Field, FieldLabel, DateInput } from "../../index"
export default function Example() {
  return (
    <>
      <Field>
        <FieldLabel>시작일</FieldLabel>
        <DateInput locale="en-US" defaultValue="2026-12-16" />
      </Field>
    </>
  )
}
