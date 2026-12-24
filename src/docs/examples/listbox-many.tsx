import { useState } from "react"
import { Listbox, ListboxItem, ListboxItemIndicator, ListboxLabel, ListboxList } from "../../index"

const days = ["월요일", "화요일", "수요일", "목요일", "금요일"]

export default function Example() {
  const [selected, setSelected] = useState(["월요일", "수요일"])
  return (
    <div data-slot="stack">
      <Listbox multiple value={selected} onValueChange={setSelected}>
        <ListboxLabel>반복할 요일</ListboxLabel>
        <ListboxList>
          {days.map((day) => (
            <ListboxItem key={day} value={day}>
              {day}
              <ListboxItemIndicator />
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
      <output>주 {selected.length}회</output>
    </div>
  )
}
