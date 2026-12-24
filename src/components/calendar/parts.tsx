import { ChevronLeft, ChevronRight } from "lucide-react"
import { useLayoutEffect, useRef, type ComponentPropsWithRef } from "react"
import { addDays, formatDate, parts, toISO, today } from "../shared/date"
import { useCalendarContext } from "./state"
import type {
  CalendarDayProps,
  CalendarHeadingProps,
  CalendarWeekdayProps,
  CalendarWeekdaysProps,
  CalendarWeeksProps,
} from "./types"
import { mergeClassName } from "../shared/class-name"
import { handle } from "../shared/handler"
import { setRefs } from "../shared/set-refs"
import { calendarStyles as css } from "./styles"

function PageButton({ step, ...props }: ComponentPropsWithRef<"button"> & { step: 1 | -1 }) {
  const calendar = useCalendarContext()
  const blocked = calendar.disabled || !calendar.canPage(step)
  return (
    <button
      type="button"
      aria-disabled={blocked || undefined}
      data-disabled={blocked ? "" : undefined}
      {...props}
      onClick={(event) => handle(event, props.onClick, () => !blocked && calendar.page(step))}
    />
  )
}

export function CalendarPrevious({ children, ...props }: ComponentPropsWithRef<"button">) {
  return (
    <PageButton
      step={-1}
      data-slot="calendar-previous"
      aria-label="이전 달"
      {...props}
      className={mergeClassName(css.previous, props.className)}
    >
      {children ?? <ChevronLeft aria-hidden />}
    </PageButton>
  )
}

export function CalendarNext({ children, ...props }: ComponentPropsWithRef<"button">) {
  return (
    <PageButton
      step={1}
      data-slot="calendar-next"
      aria-label="다음 달"
      {...props}
      className={mergeClassName(css.next, props.className)}
    >
      {children ?? <ChevronRight aria-hidden />}
    </PageButton>
  )
}

export function CalendarHeading({ children, ...props }: CalendarHeadingProps) {
  const { label } = useCalendarContext()
  return (
    <div
      data-slot="calendar-heading"
      aria-live="polite"
      {...props}
      className={mergeClassName(css.heading, props.className)}
    >
      {children ? children({ label }) : label}
    </div>
  )
}

export function CalendarYearSelect(props: ComponentPropsWithRef<"select">) {
  const { parts: current, min, max, show, locale, disabled } = useCalendarContext()
  const year = new Intl.DateTimeFormat(locale, { year: "numeric", timeZone: "UTC" })
  const first = min ? parts(min).year : Math.min(current.year, parts(today()).year - 100)
  const last = max ? parts(max).year : Math.max(current.year, parts(today()).year + 50)
  return (
    <select
      data-slot="calendar-year-select"
      aria-label="연도"
      disabled={disabled}
      value={current.year}
      {...props}
      onChange={(event) =>
        handle(event, props.onChange, (event) =>
          show(toISO(Number(event.target.value), current.month, 1)),
        )
      }
      className={mergeClassName(css.select, props.className)}
    >
      {Array.from({ length: last - first + 1 }, (_, index) => (
        <option key={index} value={first + index}>
          {year.format(Date.UTC(first + index, 0))}
        </option>
      ))}
    </select>
  )
}

export function CalendarMonthSelect(props: ComponentPropsWithRef<"select">) {
  const { parts: current, min, max, show, locale, disabled } = useCalendarContext()
  return (
    <select
      data-slot="calendar-month-select"
      aria-label="월"
      disabled={disabled}
      value={current.month}
      {...props}
      onChange={(event) =>
        handle(event, props.onChange, (event) =>
          show(toISO(current.year, Number(event.target.value), 1)),
        )
      }
      className={mergeClassName(css.select, props.className)}
    >
      {Array.from({ length: 12 }, (_, index) => {
        const first = toISO(current.year, index + 1, 1)
        const month = first.slice(0, 7)
        return (
          <option
            key={month}
            value={index + 1}
            disabled={Boolean((min && month < min.slice(0, 7)) || (max && month > max.slice(0, 7)))}
          >
            {formatDate(first, locale, { month: "long" })}
          </option>
        )
      })}
    </select>
  )
}

export function CalendarGrid({ children, ...props }: ComponentPropsWithRef<"table">) {
  const calendar = useCalendarContext()
  return (
    <table
      role="grid"
      data-slot="calendar-grid"
      aria-label={calendar.label}
      aria-multiselectable={calendar.range || undefined}
      aria-disabled={calendar.disabled || undefined}
      aria-readonly={calendar.readOnly || undefined}
      {...props}
      onMouseLeave={(event) => handle(event, props.onMouseLeave, () => calendar.setHovered(null))}
      onKeyDown={(event) =>
        handle(event, props.onKeyDown, (event) => {
          if (calendar.disabled) return
          if (event.key === "Escape" && calendar.pending) {
            // 고르던 기간만 취소하고 달력은 열어 둔다.
            event.preventDefault()
            event.stopPropagation()
            return calendar.cancel()
          }
          const rtl = getComputedStyle(event.currentTarget).direction === "rtl"
          const key =
            rtl && event.key === "ArrowLeft"
              ? "ArrowRight"
              : rtl && event.key === "ArrowRight"
                ? "ArrowLeft"
                : event.key
          if (calendar.move(key, event.shiftKey)) event.preventDefault()
        })
      }
      className={mergeClassName(css.grid, props.className)}
    >
      {children ?? (
        <>
          <CalendarWeekdays />
          <CalendarWeeks />
        </>
      )}
    </table>
  )
}

const week = [0, 1, 2, 3, 4, 5, 6]

export function CalendarWeekdays({
  children = (index) => <CalendarWeekday key={index} index={index} />,
  ...props
}: CalendarWeekdaysProps) {
  return (
    <thead {...props}>
      <tr data-slot="calendar-weekdays">{week.map((index) => children(index))}</tr>
    </thead>
  )
}

export function CalendarWeekday({ index, ...props }: CalendarWeekdayProps) {
  const { weekStart, locale } = useCalendarContext()
  // 2023년 1월 1일은 일요일이다.
  const date = addDays("2023-01-01", index + weekStart)
  return (
    <th
      scope="col"
      data-slot="calendar-weekday"
      abbr={formatDate(date, locale, { weekday: "long" })}
      {...props}
      className={mergeClassName(css.weekday, props.className)}
    >
      {props.children ?? formatDate(date, locale, { weekday: "short" })}
    </th>
  )
}

export function CalendarWeeks({
  children = (cell) => <CalendarDay key={cell.date} value={cell.date} />,
  ...props
}: CalendarWeeksProps) {
  const { weeks, month } = useCalendarContext()
  return (
    <tbody {...props}>
      {weeks.map((dates) => (
        <tr key={dates[0]} data-slot="calendar-week">
          {dates.map((date) => children({ date, outside: date.slice(0, 7) !== month.slice(0, 7) }))}
        </tr>
      ))}
    </tbody>
  )
}

export function CalendarDay({ value: date, children, ref, ...props }: CalendarDayProps) {
  const calendar = useCalendarContext()
  const { start, end, focused, locale, month } = calendar
  const outside = date.slice(0, 7) !== month.slice(0, 7)
  const unavailable = calendar.isUnavailable(date)
  const disabled = calendar.disabled || calendar.isOut(date)
  const inRange = Boolean(!outside && start && end && date >= start && date <= end)
  const edge = date === start || date === end
  const selected = inRange && (calendar.range || edge)
  const active = !outside && date === focused
  const label = String(parts(date).day)
  const cell = useRef<HTMLTableCellElement>(null)

  const select = () => {
    if (!outside && calendar.select(date)) calendar.onSelect?.(date)
  }
  const { shouldFocusRef } = calendar
  useLayoutEffect(() => {
    if (!active || !shouldFocusRef.current) return
    shouldFocusRef.current = false
    cell.current?.focus()
  }, [active, shouldFocusRef])

  return (
    <td
      role="gridcell"
      data-slot="calendar-day"
      data-value={date}
      data-outside={outside || undefined}
      data-today={date === today() || undefined}
      data-selected={selected || undefined}
      data-range-start={(calendar.range && selected && date === start) || undefined}
      data-range-end={(calendar.range && selected && date === end) || undefined}
      data-range-middle={(calendar.range && selected && !edge) || undefined}
      data-unavailable={unavailable || undefined}
      data-disabled={disabled || undefined}
      aria-label={formatDate(date, locale, {
        year: "numeric",
        month: "long",
        day: "numeric",
        weekday: "long",
      })}
      aria-current={date === today() ? "date" : undefined}
      aria-selected={selected}
      aria-disabled={outside || disabled || unavailable || undefined}
      tabIndex={outside || calendar.disabled ? undefined : active ? 0 : -1}
      {...props}
      ref={(node) => setRefs(node, cell, ref)}
      onMouseEnter={(event) =>
        handle(
          event,
          props.onMouseEnter,
          () => calendar.pending && !outside && calendar.setHovered(date),
        )
      }
      onFocus={(event) =>
        handle(event, props.onFocus, () => calendar.pending && calendar.setHovered(date))
      }
      onClick={(event) => handle(event, props.onClick, select)}
      onKeyDown={(event) =>
        handle(event, props.onKeyDown, (event) => {
          if (event.key !== "Enter" && event.key !== " ") return
          event.preventDefault()
          select()
        })
      }
      className={mergeClassName(css.day, props.className)}
    >
      {typeof children === "function"
        ? children({ date, outside, label, selected, disabled: disabled || unavailable })
        : (children ?? label)}
    </td>
  )
}
