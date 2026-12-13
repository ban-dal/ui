import { useState } from "react"
import { Check } from "lucide-react"
import { Input, EmailInput, Button, Checkbox, CheckboxIndicator } from "../../index"
export default function Example() {
  const [done, setDone] = useState(false)
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setDone(true)
      }}
    >
      <Input name="name" aria-label="이름" placeholder="이름" required />
      <EmailInput name="email" aria-label="이메일" placeholder="이메일" required />
      <label data-slot="label">
        <Checkbox name="terms" required>
          <CheckboxIndicator>
            <Check size={16} aria-hidden />
          </CheckboxIndicator>
        </Checkbox>
        이용 약관 동의
      </label>
      <Button type="submit">가입하기</Button>
      <output>{done ? "가입 정보 확인 완료" : ""}</output>
    </form>
  )
}
