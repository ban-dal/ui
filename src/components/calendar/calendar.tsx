import { Check, ChevronDown } from "lucide-react"
import { useRef, useState } from "react"
import {
  CalendarGrid,
  CalendarHeading,
  CalendarMonthSelect,
  CalendarNext,
  CalendarPrevious,
  CalendarYearSelect,
} from "./parts"
import { mergeClassName } from "../shared/class-name"
import { CalendarContext, useCalendar, type CalendarState } from "./state"
import { calendarStyles as css } from "./styles"
import type { CalendarMode, CalendarProps } from "./types"

export function Calendar<Mode extends CalendarMode = "single">({
  mode,
  value,
  defaultValue,
  onValueChange,
  defaultMonth,
  min,
  max,
  isDateUnavailable,
  locale,
  weekStartsOn,
  fixedWeeks = true,
  disabled,
  readOnly,
  children,
  ...props
}: CalendarProps<Mode>) {
  const calendar = useCalendar({
    mode,
    value,
    defaultValue,
    onValueChange,
    defaultMonth,
    min,
    max,
    isDateUnavailable,
    locale,
    weekStartsOn,
    fixedWeeks,
    disabled,
    readOnly,
  }) as CalendarState
  return (
    <CalendarContext value={calendar}>
      <div
        role="group"
        data-slot="calendar"
        data-disabled={disabled || undefined}
        {...props}
        className={mergeClassName(css.root, props.className)}
      >
        {children ?? <CalendarPanel disabled={disabled} />}
      </div>
    </CalendarContext>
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
        {!editing && <CalendarPrevious />}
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
          <CalendarNext />
        )}
      </div>
      <CalendarGrid />
    </>
  )
}
