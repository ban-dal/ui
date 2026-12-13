import { Calendar } from "../../index"

export default function Example() {
  return (
    <Calendar
      aria-label="일정 달력"
      mode="range"
      defaultValue={["2026-12-16", "2026-12-19"]}
      fixedWeeks
    />
  )
}
