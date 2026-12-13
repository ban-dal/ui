import { useState } from "react"

import {
  EmailInput,
  Field,
  FieldLabel,
  PasswordInput,
  PasswordInputControl,
  Button,
} from "../../index"
export default function Example() {
  const [done, setDone] = useState(false)
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setDone(true)
      }}
    >
      <Field>
        <FieldLabel>이메일</FieldLabel>
        <EmailInput name="email" required />
      </Field>
      <Field>
        <FieldLabel>비밀번호</FieldLabel>
        <PasswordInput name="password" autoComplete="current-password" required>
          <PasswordInputControl />
        </PasswordInput>
      </Field>
      <Button type="submit">로그인</Button>
      <output>{done ? "입력 확인 완료" : ""}</output>
    </form>
  )
}
