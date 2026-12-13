import { useRef, useState } from "react"
import { Check, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react"
import {
  Calendar as SdkCalendar,
  CalendarPrevious,
  CalendarHeading,
  CalendarNext,
  CalendarYearSelect,
  CalendarMonthSelect,
  CalendarGrid,
  CalendarWeekdays,
  CalendarWeekday,
  CalendarWeeks,
  CalendarDay,
} from "@ui-sdk/react/calendar"
import type { CalendarProps } from "../types"
import { calendarStyles as css } from "../styles"

export function Calendar({ children, ...props }: CalendarProps) {
  return (
    <SdkCalendar fixedWeeks {...props}>
      {children ??
        ((props.months ?? 1) === 1 ? <CalendarPanel disabled={props.disabled} /> : undefined)}
    </SdkCalendar>
  )
}

export function CalendarPanel({ disabled }: { disabled?: boolean }) {
  const [editing, setEditing] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const finish = () => {
    setEditing(false)
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }))
  }
  return (
    <>
      <div
        data-slot="row"
        className={css.header}
        onKeyDown={(event) => {
          if (editing && event.key === "Escape") {
            event.preventDefault()
            event.stopPropagation()
            finish()
          }
        }}
        onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget))
            setEditing(false)
        }}
      >
        {!editing && (
          <CalendarPrevious aria-label="이전 달">
            <ChevronLeft aria-hidden />
          </CalendarPrevious>
        )}
        <CalendarHeading className={editing ? css.hidden : undefined}>
          {({ label }) =>
            editing ? (
              label
            ) : (
              <button
                type="button"
                ref={trigger}
                className={css.trigger}
                disabled={disabled}
                aria-label={label + " 연월 변경"}
                onClick={() => setEditing(true)}
              >
                {label}
                <ChevronDown size={14} aria-hidden />
              </button>
            )
          }
        </CalendarHeading>
        {editing ? (
          <>
            <CalendarYearSelect aria-label="연도" autoFocus />
            <CalendarMonthSelect aria-label="월" />
            <button type="button" className={css.done} aria-label="연월 변경 완료" onClick={finish}>
              <Check size={16} aria-hidden />
            </button>
          </>
        ) : (
          <CalendarNext aria-label="다음 달">
            <ChevronRight aria-hidden />
          </CalendarNext>
        )}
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
    </>
  )
}
