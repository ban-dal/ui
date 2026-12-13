import { EmailInput } from "../../index"
export default function Example() {
  return (
    <>
      <EmailInput
        domains={["design.example", "dev.example"]}
        aria-label="이메일"
        placeholder="name@example.com"
        clearable
        clearLabel="이메일 지우기"
      />
    </>
  )
}
