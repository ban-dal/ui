import { useMemo } from "react"
import { daysInMonth, isISODate, parts, toISO, toUTC } from "../shared/date"
import { SegmentedInput, type Segment, type SegmentValues } from "../shared/segments"
import { useControlled } from "../shared/use-controlled"
import type { DateInputProps } from "./types"

const segments: Record<string, Segment> = {
  year: { type: "year", label: "연도", min: 1, max: 9999, digits: 4, placeholder: "YYYY" },
  month: { type: "month", label: "월", min: 1, max: 12, digits: 2, placeholder: "MM" },
  day: { type: "day", label: "일", min: 1, max: 31, digits: 2, placeholder: "DD" },
}

const empty: SegmentValues = { year: null, month: null, day: null }

function toValue({ year, month, day }: SegmentValues) {
  if (!year || !month || !day) return ""
  // 네 자리를 다 입력하기 전의 연도는 아직 값으로 보지 않는다.
  if (year < 1000) return ""
  return toISO(year, month, Math.min(day, daysInMonth(year, month)))
}

export function DateInput({
  value: controlled,
  defaultValue,
  onValueChange,
  min,
  max,
  isDateUnavailable,
  locale = "ko-KR",
  ...props
}: DateInputProps) {
  const [value, setValue] = useControlled(controlled, defaultValue ?? null)
  const layout = useMemo(() => {
    const format = new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone: "UTC",
    })
    const items = format
      .formatToParts(toUTC("2026-12-16"))
      .map((part) => segments[part.type] ?? part.value)
    // 한국어 형식은 마침표로 끝난다. 뒤에 입력할 것이 없으므로 표시하지 않는다.
    return typeof items.at(-1) === "string" ? items.slice(0, -1) : items
  }, [locale])

  return (
    <SegmentedInput
      slot="date-input"
      segmentSlot="date-input-segment"
      {...props}
      layout={layout}
      value={value ?? ""}
      toValues={(text) => (isISODate(text) ? parts(text) : empty)}
      toValue={toValue}
      outOfRange={Boolean(
        value && ((min && value < min) || (max && value > max) || isDateUnavailable?.(value)),
      )}
      onFormReset={() => setValue(defaultValue ?? null)}
      onValueChange={(next) => {
        setValue(next || null)
        onValueChange?.(next || null)
      }}
    />
  )
}
