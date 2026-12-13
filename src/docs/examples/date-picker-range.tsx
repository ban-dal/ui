import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react"
import {
  DatePicker,
  DatePickerInput,
  DatePickerTrigger,
  DatePickerContent,
  CalendarPrevious,
  CalendarNext,
  CalendarHeading,
  CalendarGrid,
  CalendarWeekdays,
  CalendarWeekday,
  CalendarWeeks,
  CalendarDay,
} from "../../index"
export default function Example() {
  return (
    <DatePicker mode="range" fixedWeeks defaultValue={["2026-12-16", "2026-12-19"]}>
      <div data-slot="stack">
        <label>
          시작일
          <DatePickerInput aria-label="시작일" />
        </label>
        <label>
          종료일
          <DatePickerInput end aria-label="종료일" />
        </label>
        <DatePickerTrigger aria-label="기간 선택">
          <CalendarDays aria-hidden size={18} />
          기간 선택
        </DatePickerTrigger>
      </div>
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
          <CalendarWeekdays>{(i) => <CalendarWeekday index={i} />}</CalendarWeekdays>
          <CalendarWeeks>
            {(cell) => (
              <CalendarDay value={cell.date}>{(day) => day.label.replace(/일$/, "")}</CalendarDay>
            )}
          </CalendarWeeks>
        </CalendarGrid>
      </DatePickerContent>
    </DatePicker>
  )
}
