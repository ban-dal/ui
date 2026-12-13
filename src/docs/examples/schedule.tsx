import { useState } from "react"

import { Input, DateField, TimeInput, Button } from "../../index"
export default function Example() {
  const [result, setResult] = useState("")
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setResult([...new FormData(e.currentTarget).values()].join(" · "))
      }}
    >
      <Input aria-label="제목" name="title" placeholder="일정 제목" required />
      <DateField label="날짜" name="date" defaultValue="2026-12-16" />
      <TimeInput aria-label="시작 시간" name="time" defaultValue="14:00" />
      <Button type="submit">등록</Button>
      <output>{result}</output>
    </form>
  )
}
