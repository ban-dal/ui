import {
  Field,
  FieldLabel,
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from "../../index"
export default function Example() {
  return (
    <>
      <Field>
        <FieldLabel>비밀번호</FieldLabel>
        <PasswordInput>
          <PasswordInputControl autoComplete="current-password" />
          <PasswordInputToggle aria-label="비밀번호 표시" />
        </PasswordInput>
      </Field>
    </>
  )
}
