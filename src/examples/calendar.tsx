import { ChevronLeft, ChevronRight } from "lucide-react"
import {
  Calendar,
  CalendarPrevious,
  CalendarHeading,
  CalendarNext,
  CalendarGrid,
  CalendarWeekdays,
  CalendarWeekday,
  CalendarWeeks,
  CalendarDay,
} from "../index"
export default function Example() {
  return (
    <>
      <Calendar aria-label="일정 달력" defaultValue="2026-12-16">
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
              <CalendarDay value={cell.date}>
                {(day) => day.label.replace(/^(\d+)일$/, "$1")}
              </CalendarDay>
            )}
          </CalendarWeeks>
        </CalendarGrid>
      </Calendar>
    </>
  )
}
