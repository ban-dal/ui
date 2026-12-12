import { useState } from "react"
import {
  Button,
  Group,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../index"

export default function Example() {
  const [query, setQuery] = useState("디자인 리뷰")
  return (
    <div data-slot="stack">
      <Group aria-label="연락처">
        <Select name="country" defaultValue="+82">
          <SelectTrigger aria-label="국가 번호">
            <SelectValue />
          </SelectTrigger>
          <SelectContent sideOffset={8}>
            {["+82", "+81", "+1", "+44"].map((code) => (
              <SelectItem key={code} value={code}>
                {code}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input name="phone" type="tel" aria-label="전화번호" placeholder="10 1234 5678" />
      </Group>
      <Group aria-label="소요 시간">
        <Input name="amount" inputMode="numeric" aria-label="시간 값" defaultValue="30" />
        <Select name="unit" defaultValue="minute">
          <SelectTrigger aria-label="시간 단위">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="end" sideOffset={8}>
            <SelectItem value="minute">분</SelectItem>
            <SelectItem value="hour">시간</SelectItem>
          </SelectContent>
        </Select>
      </Group>
      <Group aria-label="일정 검색">
        <Input aria-label="검색어" placeholder="일정 검색" value={query} onValueChange={setQuery} />
        <Button variant="ghost" disabled={!query} onClick={() => setQuery("")}>
          지우기
        </Button>
      </Group>
    </div>
  )
}
