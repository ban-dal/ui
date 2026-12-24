import { Minus, Plus } from "lucide-react"
import {
  Field,
  FieldLabel,
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "../index"

export default function Example() {
  return (
    <Field>
      <NumberField name="people" defaultValue={4} min={1} max={12}>
        <FieldLabel>참여 인원</FieldLabel>
        <NumberFieldGroup>
          <NumberFieldDecrement aria-label="1명 줄이기">
            <Minus aria-hidden />
          </NumberFieldDecrement>
          <NumberFieldInput />
          <NumberFieldIncrement aria-label="1명 늘리기">
            <Plus aria-hidden />
          </NumberFieldIncrement>
        </NumberFieldGroup>
      </NumberField>
    </Field>
  )
}
