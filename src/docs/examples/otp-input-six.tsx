import { Field, FieldLabel, OTPInput, OTPInputGroup, OTPInputSlot } from "../../index"
export default function Example() {
  return (
    <>
      <Field>
        <FieldLabel>인증번호</FieldLabel>
        <OTPInput length={6}>
          <OTPInputGroup>
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <OTPInputSlot key={index} aria-label={index ? index + 1 + "번째 자리" : undefined} />
            ))}
          </OTPInputGroup>
        </OTPInput>
      </Field>
    </>
  )
}
