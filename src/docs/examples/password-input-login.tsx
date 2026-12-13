import { EyeOff, Eye } from "lucide-react"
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
        <PasswordInput autoComplete="current-password">
          <PasswordInputControl />
          <PasswordInputToggle aria-label="비밀번호 표시">
            {(s) => (s.visible ? <EyeOff aria-hidden /> : <Eye aria-hidden />)}
          </PasswordInputToggle>
        </PasswordInput>
      </Field>
    </>
  )
}
