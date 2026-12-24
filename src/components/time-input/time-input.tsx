import { useMemo } from "react"
import { SegmentedInput, type Segment, type SegmentValues } from "../shared/segments"
import { useControlled } from "../shared/use-controlled"
import type { TimeInputProps } from "./types"

const minute: Segment = {
  type: "minute",
  label: "분",
  min: 0,
  max: 59,
  digits: 2,
  placeholder: "––",
}

function timeLayout(locale: string, hour12: boolean | undefined) {
  const format = new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
    hour12,
    timeZone: "UTC",
  })
  const twelve = Boolean(format.resolvedOptions().hour12)
  const period = (hour: number) =>
    format
      .formatToParts(new Date(Date.UTC(2026, 0, 1, hour)))
      .find((part) => part.type === "dayPeriod")?.value ?? ""
  const segments: Record<string, Segment> = {
    minute,
    hour: { ...minute, type: "hour", label: "시", min: twelve ? 1 : 0, max: twelve ? 12 : 23 },
    dayPeriod: {
      type: "dayPeriod",
      label: "오전/오후",
      min: 0,
      max: 1,
      digits: 1,
      placeholder: "––",
      options: [
        { value: 0, label: period(9), keys: "aㅁ" },
        { value: 1, label: period(21), keys: "pㅔ" },
      ],
    },
  }
  const layout = format
    .formatToParts(new Date(Date.UTC(2026, 0, 1, 9, 30)))
    .map((part) => segments[part.type] ?? part.value)
  return { layout, twelve }
}

export function TimeInput({
  value: controlled,
  defaultValue,
  onValueChange,
  min,
  max,
  locale = "ko-KR",
  hour12,
  ...props
}: TimeInputProps) {
  const [value, setValue] = useControlled(controlled, defaultValue ?? null)
  const { layout, twelve } = useMemo(() => timeLayout(locale, hour12), [locale, hour12])

  const toValues = (text: string): SegmentValues => {
    const match = /^([01]\d|2[0-3]):([0-5]\d)/.exec(text)
    if (!match) return { hour: null, minute: null, dayPeriod: null }
    const hour = Number(match[1])
    return {
      hour: twelve ? hour % 12 || 12 : hour,
      minute: Number(match[2]),
      dayPeriod: hour < 12 ? 0 : 1,
    }
  }
  const toValue = (values: SegmentValues) => {
    if (values.hour == null || values.minute == null || (twelve && values.dayPeriod == null))
      return ""
    const hour = twelve ? (values.hour % 12) + (values.dayPeriod ? 12 : 0) : values.hour
    return [hour, values.minute].map((part) => String(part).padStart(2, "0")).join(":")
  }

  return (
    <SegmentedInput
      slot="time-input"
      segmentSlot="time-input-segment"
      {...props}
      layout={layout}
      value={value ?? ""}
      toValues={toValues}
      toValue={toValue}
      outOfRange={Boolean(value && ((min && value < min) || (max && value > max)))}
      onFormReset={() => setValue(defaultValue ?? null)}
      onValueChange={(next) => {
        setValue(next || null)
        onValueChange?.(next || null)
      }}
    />
  )
}
