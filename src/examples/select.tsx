import { useState } from "react"
import { Check, ChevronDown } from "lucide-react"
import {
  Select,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
} from "../index"

export default function Example(options: { disabled?: boolean; required?: boolean }) {
  const [duration, setDuration] = useState("30")
  return (
    <div data-slot="stack">
      <Select
        {...options}
        name="duration"
        value={duration}
        onValueChange={(v) => setDuration(v ?? "30")}
      >
        <SelectLabel>진행 시간</SelectLabel>
        <SelectTrigger>
          <SelectValue />
          <ChevronDown aria-hidden />
        </SelectTrigger>
        <SelectContent sideOffset={8}>
          {["15", "30", "45", "60", "90"].map((v) => (
            <SelectItem key={v} value={v} disabled={v === "60"}>
              {v}분{v === "60" && " (마감)"}
              <SelectItemIndicator>
                <Check aria-hidden />
              </SelectItemIndicator>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
