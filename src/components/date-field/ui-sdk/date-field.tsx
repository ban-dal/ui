import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react"
import {
  DatePicker,
  DatePickerInput,
  DatePickerContent,
  DatePickerHint,
  DatePickerTrigger,
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
} from "@ui-sdk/react/date-picker"
import type { DateFieldProps } from "../types"
export function DateField({ label, ...options }: DateFieldProps) {
  return (
    <DatePicker {...options} mode="single">
      <div data-slot="row">
        <DatePickerInput aria-label={label} />
        <DatePickerTrigger aria-label={label + " 달력 열기"}>
          <CalendarDays size={18} aria-hidden />
        </DatePickerTrigger>
      </div>
      <DatePickerHint />
      <DatePickerContent>
        <div data-slot="row">
          <CalendarPrevious aria-label="이전 달">
            <ChevronLeft aria-hidden />
          </CalendarPrevious>
          <CalendarHeading />
          <CalendarNext aria-label="다음 달">
            <ChevronRight aria-hidden />
          </CalendarNext>
        </div>
        <CalendarGrid>
          <CalendarWeekdays>{(index) => <CalendarWeekday index={index} />}</CalendarWeekdays>
          <CalendarWeeks>
            {(cell) => (
              <CalendarDay value={cell.date}>
                {(day) => day.label.replace(/^(\d+)일$/, "$1")}
              </CalendarDay>
            )}
          </CalendarWeeks>
        </CalendarGrid>
      </DatePickerContent>
    </DatePicker>
  )
}
