import { Field, FieldLabel, OTPInput, OTPInputGroup, OTPInputSlot } from "../index"
export default function Example() {
  return (
    <>
      <Field>
        <FieldLabel>인증번호</FieldLabel>
        <OTPInput maxLength={4}>
          <OTPInputGroup>
            {[0, 1, 2, 3].map((index) => (
              <OTPInputSlot key={index} index={index} />
            ))}
          </OTPInputGroup>
        </OTPInput>
      </Field>
    </>
  )
}
