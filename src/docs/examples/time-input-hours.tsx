import { Field, FieldLabel, TimeInput } from "../../index"
export default function Example() {
  return (
    <>
      <Field>
        <FieldLabel>업무 시간 (09–18시)</FieldLabel>
        <TimeInput min="09:00" max="18:00" defaultValue="09:30" />
      </Field>
    </>
  )
}
