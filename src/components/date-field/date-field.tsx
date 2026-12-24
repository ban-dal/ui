import { CalendarDays } from "lucide-react"
import {
  DatePicker,
  DatePickerContent,
  DatePickerHint,
  DatePickerInput,
  DatePickerTrigger,
} from "../date-picker"
import type { DateFieldProps } from "./types"

export function DateField({ label, ...options }: DateFieldProps) {
  return (
    <DatePicker {...options}>
      <div data-slot="row">
        <DatePickerInput aria-label={label} />
        <DatePickerTrigger aria-label={label + " 달력 열기"}>
          <CalendarDays size={18} aria-hidden />
        </DatePickerTrigger>
      </div>
      <DatePickerHint />
      <DatePickerContent align="end" />
    </DatePicker>
  )
}
