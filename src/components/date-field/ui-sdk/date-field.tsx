import { CalendarDays } from "lucide-react"
import {
  DatePicker,
  DatePickerInput,
  DatePickerContent,
  DatePickerHint,
  DatePickerTrigger,
} from "@ui-sdk/react/date-picker"
import { CalendarPanel } from "../../calendar/ui-sdk/calendar"
import type { DateFieldProps } from "../types"
export function DateField({ label, ...options }: DateFieldProps) {
  return (
    <DatePicker fixedWeeks {...options} mode="single">
      <div data-slot="row">
        <DatePickerInput aria-label={label} />
        <DatePickerTrigger aria-label={label + " 달력 열기"}>
          <CalendarDays size={18} aria-hidden />
        </DatePickerTrigger>
      </div>
      <DatePickerHint />
      <DatePickerContent>
        <CalendarPanel disabled={options.disabled} />
      </DatePickerContent>
    </DatePicker>
  )
}
