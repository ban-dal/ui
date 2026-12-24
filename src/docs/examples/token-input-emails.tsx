import { Field, FieldDescription, FieldLabel, TokenInput } from "../../index"

export default function Example() {
  return (
    <Field>
      <FieldLabel>초대할 이메일</FieldLabel>
      <TokenInput
        name="emails"
        inputMode="email"
        maxTokens={5}
        validate={(email) => /^\S+@\S+\.\S+$/.test(email)}
        placeholder="name@example.com"
      />
      <FieldDescription>
        5명까지 추가합니다. 여러 주소를 한 번에 붙여넣을 수 있습니다.
      </FieldDescription>
    </Field>
  )
}
