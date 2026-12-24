import { useState } from "react"
import {
  Select,
  SelectContent,
  SelectEmpty,
  SelectFilterProvider,
  SelectInput,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectList,
  SelectTrigger,
  SelectValue,
} from "../../index"

const cities = ["서울", "부산", "대구", "인천", "광주", "대전", "울산"]

export default function Example() {
  const [city, setCity] = useState<string | null>(null)
  return (
    <div data-slot="stack">
      <SelectFilterProvider>
        <Select
          items={cities.map((value) => ({ value, label: value }))}
          value={city}
          onValueChange={setCity}
        >
          <SelectLabel>도시</SelectLabel>
          <SelectTrigger>
            <SelectValue placeholder="도시 선택" />
          </SelectTrigger>
          <SelectContent>
            <SelectInput aria-label="도시 검색" placeholder="도시 검색" />
            <SelectEmpty>일치하는 도시가 없습니다.</SelectEmpty>
            <SelectList>
              {cities.map((value) => (
                <SelectItem key={value} value={value}>
                  {value}
                  <SelectItemIndicator />
                </SelectItem>
              ))}
            </SelectList>
          </SelectContent>
        </Select>
      </SelectFilterProvider>
    </div>
  )
}
