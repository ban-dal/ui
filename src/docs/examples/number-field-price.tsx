import { useState } from "react"
import {
  Field,
  FieldDescription,
  FieldLabel,
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from "../../index"

export default function Example() {
  const [price, setPrice] = useState<number | null>(12000)
  return (
    <Field>
      <NumberField
        value={price}
        onValueChange={setPrice}
        min={0}
        step={1000}
        locale="ko-KR"
        format={{ style: "currency", currency: "KRW" }}
      >
        <FieldLabel>회의실 대여료</FieldLabel>
        <NumberFieldGroup>
          <NumberFieldInput />
        </NumberFieldGroup>
      </NumberField>
      <FieldDescription>
        ↑와 ↓로 1,000원씩 바꿉니다. 저장값은 {price ?? "없음"}입니다.
      </FieldDescription>
    </Field>
  )
}
