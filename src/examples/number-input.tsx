import { Minus, Plus } from "lucide-react"
import {
  Field,
  FieldLabel,
  NumberInput,
  NumberInputGroup,
  NumberInputDecrement,
  NumberInputControl,
  NumberInputIncrement,
} from "../index"
export default function Example() {
  return (
    <>
      <Field>
        <FieldLabel>참여 인원</FieldLabel>
        <NumberInput defaultValue={3} min={1}>
          <NumberInputGroup>
            <NumberInputDecrement aria-label="줄이기">
              <Minus size={16} aria-hidden />
            </NumberInputDecrement>
            <NumberInputControl />
            <NumberInputIncrement aria-label="늘리기">
              <Plus size={16} aria-hidden />
            </NumberInputIncrement>
          </NumberInputGroup>
        </NumberInput>
      </Field>
    </>
  )
}
