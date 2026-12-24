import { createContext, use, useRef, useState } from "react"
import {
  addDays,
  addMonths,
  firstDayOfWeek,
  formatDate,
  monthWeeks,
  parts,
  startOfMonth,
  toUTC,
  today,
} from "../shared/date"
import { useControlled } from "../shared/use-controlled"
import type { CalendarMode, CalendarOptions, CalendarRange, CalendarValue } from "./types"

type Value = string | CalendarRange | null

export function useCalendar<Mode extends CalendarMode>({
  mode,
  value: controlled,
  defaultValue,
  onValueChange,
  defaultMonth,
  min,
  max,
  isDateUnavailable,
  locale = "ko-KR",
  weekStartsOn,
  fixedWeeks = false,
  disabled = false,
  readOnly = false,
}: CalendarOptions<Mode>) {
  const [value, setOwn] = useControlled<Value>(controlled, defaultValue ?? null)
  const range = mode === "range"
  const first = Array.isArray(value) ? value[0] : value
  // 화살표로 옮긴 위치. 그 달을 표시하고 Tab으로 들어올 날짜로도 쓴다.
  const [focused, setFocused] = useState(() => {
    const date = defaultMonth ?? first ?? today()
    return min && date < min ? min : max && date > max ? max : date
  })
  /** 기간의 시작일만 고른 상태 */
  const [pending, setPending] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const shouldFocusRef = useRef(false)

  const month = startOfMonth(focused)
  const weekStart = weekStartsOn ?? firstDayOfWeek(locale)
  const [start, end] = pending
    ? [pending, hovered ?? pending].sort()
    : Array.isArray(value)
      ? value
      : [value, value]

  const isOut = (date: string) => Boolean((min && date < min) || (max && date > max))
  const show = (date: string) =>
    setFocused(min && date < min ? min : max && date > max ? max : date)

  const change = (next: Value) => {
    setOwn(next)
    onValueChange?.(next as CalendarValue<Mode>)
  }
  /** 값이 정해졌으면 true, 종료일을 더 골라야 하면 false를 반환한다. */
  const select = (date: string) => {
    if (disabled || readOnly || isOut(date) || isDateUnavailable?.(date)) return false
    setFocused(date)
    if (range && !pending) {
      setPending(date)
      setHovered(null)
      return false
    }
    setPending(null)
    change(range ? ([pending!, date].sort() as CalendarRange) : date)
    return true
  }

  return {
    value,
    range,
    start,
    end,
    pending,
    month,
    focused,
    locale,
    disabled,
    readOnly,
    min,
    max,
    weekStart,
    shouldFocusRef,
    label: formatDate(month, locale, { year: "numeric", month: "long" }),
    weeks: monthWeeks(month, weekStart, fixedWeeks),
    isOut,
    isUnavailable: (date: string) => Boolean(isDateUnavailable?.(date)),
    show,
    change,
    select,
    setHovered,
    cancel: () => setPending(null),
    canPage: (step: number) => {
      const target = addMonths(month, step)
      return step < 0 ? !min || target.slice(0, 7) >= min.slice(0, 7) : !max || target <= max
    },
    page: (step: number) => show(addMonths(focused, step)),
    move: (key: string, shift: boolean) => {
      const weekday = (toUTC(focused).getUTCDay() - weekStart + 7) % 7
      const next = {
        ArrowLeft: () => addDays(focused, -1),
        ArrowRight: () => addDays(focused, 1),
        ArrowUp: () => addDays(focused, -7),
        ArrowDown: () => addDays(focused, 7),
        Home: () => addDays(focused, -weekday),
        End: () => addDays(focused, 6 - weekday),
        PageUp: () => addMonths(focused, shift ? -12 : -1),
        PageDown: () => addMonths(focused, shift ? 12 : 1),
      }[key]
      if (!next) return false
      shouldFocusRef.current = true
      show(next())
      return true
    },
    parts: parts(month),
  }
}

export type CalendarState = ReturnType<typeof useCalendar>

export const CalendarContext = createContext<
  (CalendarState & { onSelect?: (date: string) => void }) | null
>(null)

export function useCalendarContext() {
  const context = use(CalendarContext)
  if (!context) throw new Error("달력 부품은 Calendar나 DatePicker 안에서 사용해야 합니다.")
  return context
}
