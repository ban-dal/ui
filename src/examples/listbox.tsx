import { useState } from "react"
import { Listbox, ListboxItem, ListboxItemIndicator, ListboxLabel, ListboxList } from "../index"

const rooms = [
  { value: "a", label: "회의실 A · 4명" },
  { value: "b", label: "회의실 B · 8명" },
  { value: "c", label: "라운지 · 12명" },
]

export default function Example() {
  const [room, setRoom] = useState<string | null>("a")
  return (
    <div data-slot="stack">
      <Listbox value={room} onValueChange={setRoom}>
        <ListboxLabel>장소</ListboxLabel>
        <ListboxList>
          {rooms.map(({ value, label }) => (
            <ListboxItem key={value} value={value}>
              {label}
              <ListboxItemIndicator />
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}
