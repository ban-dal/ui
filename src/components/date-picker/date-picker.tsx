import { Popover } from "@base-ui/react/popover"
import { CalendarDays } from "lucide-react"
import {
  createContext,
  use,
  useState,
  type ComponentProps,
  type ComponentPropsWithRef,
} from "react"
import { CalendarPanel } from "../calendar/calendar"
import {
  CalendarContext,
  useCalendar,
  useCalendarContext,
  type CalendarState,
} from "../calendar/state"
import type { CalendarMode, CalendarRange } from "../calendar/types"
import { DateInput } from "../date-input"
import { formatDate } from "../shared/date"
import { splitPlacement } from "../shared/placement"
import { useControlled } from "../shared/use-controlled"
import type { DatePickerContentProps, DatePickerInputProps, DatePickerProps } from "./types"
import { mergeClassName } from "../shared/class-name"
import { datePickerStyles as css } from "./styles"

interface Picker {
  name?: string
  required?: boolean
  /** 한쪽만 입력한 기간. 둘 다 채워지면 값이 된다. */
  partial: [string | null, string | null]
  setPartial: (value: [string | null, string | null]) => void
}
const PickerContext = createContext<Picker | null>(null)

function usePicker() {
  const context = use(PickerContext)
  if (!context) throw new Error("DatePicker 부품은 DatePicker 안에서 사용해야 합니다.")
  return context
}

export function DatePicker<Mode extends CalendarMode = "single">({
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
  name,
  required,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  children,
  ...props
}: DatePickerProps<Mode>) {
  const [open, setOpen] = useControlled(controlledOpen, defaultOpen)
  const [partial, setPartial] = useState<Picker["partial"]>([null, null])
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
  const change = (next: boolean) => {
    setOpen(next)
    onOpenChange?.(next)
    if (!next) calendar.cancel()
    // 입력창에서 바꾼 날짜가 보이도록 연다.
    else if (calendar.start) calendar.show(calendar.start)
  }

  return (
    <CalendarContext value={{ ...calendar, onSelect: () => change(false) }}>
      <PickerContext value={{ name, required, partial, setPartial }}>
        <Popover.Root open={open} onOpenChange={(next) => change(next)}>
          <div
            data-slot="date-picker"
            data-mode={mode ?? "single"}
            {...props}
            className={mergeClassName(css.root, props.className)}
          >
            {children}
          </div>
        </Popover.Root>
      </PickerContext>
    </CalendarContext>
  )
}

export function DatePickerInput({ end, ...props }: DatePickerInputProps) {
  const calendar = useCalendarContext()
  const { name, required, partial, setPartial } = usePicker()
  const range = Array.isArray(calendar.value) ? calendar.value : partial
  const side = end ? 1 : 0

  return (
    <DateInput
      data-slot="date-picker-input"
      {...props}
      className={mergeClassName(css.input, props.className)}
      name={name}
      required={required}
      min={calendar.min}
      max={calendar.max}
      locale={calendar.locale}
      disabled={calendar.disabled}
      readOnly={calendar.readOnly}
      value={calendar.range ? range[side] : (calendar.value as string | null)}
      onValueChange={(next) => {
        if (!calendar.range) return calendar.change(next)
        const pair: Picker["partial"] = side ? [range[0], next] : [next, range[1]]
        setPartial(pair)
        if (pair[0] && pair[1]) calendar.change([...pair].sort() as CalendarRange)
        else if (calendar.value) calendar.change(null)
      }}
    />
  )
}

export function DatePickerTrigger({ children, ...props }: ComponentProps<typeof Popover.Trigger>) {
  const { disabled, readOnly } = useCalendarContext()
  return (
    <Popover.Trigger
      data-slot="date-picker-trigger"
      disabled={disabled || readOnly}
      {...props}
      className={mergeClassName(css.trigger, props.className)}
    >
      {children ?? <CalendarDays aria-hidden />}
    </Popover.Trigger>
  )
}

/** 입력한 날짜를 요일까지 풀어 보여 준다. 비어 있으면 입력 형식을 안내한다. */
export function DatePickerHint(props: ComponentPropsWithRef<"p">) {
  const { value, locale } = useCalendarContext()
  const format = (date: string) =>
    formatDate(date, locale, { year: "numeric", month: "long", day: "numeric", weekday: "long" })
  return (
    <p
      data-slot="date-picker-hint"
      {...props}
      className={mergeClassName(css.hint, props.className)}
    >
      {props.children ??
        (Array.isArray(value)
          ? value.map(format).join(" – ")
          : value
            ? format(value)
            : "YYYY. MM. DD.")}
    </p>
  )
}

export function DatePickerContent({ children, ...props }: DatePickerContentProps) {
  const { container, positioner, popup } = splitPlacement({ align: "start", ...props })
  const { focused, disabled } = useCalendarContext()
  return (
    <Popover.Portal container={container}>
      <Popover.Positioner data-slot="positioner" {...positioner} className={css.positioner}>
        <Popover.Popup
          data-slot="date-picker-content"
          aria-label="날짜 선택"
          initialFocus={() =>
            document.querySelector<HTMLElement>(
              `[data-slot="date-picker-content"] [data-value="${focused}"]`,
            )
          }
          {...popup}
          className={mergeClassName(css.content, popup.className)}
        >
          {children ?? <CalendarPanel disabled={disabled} />}
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  )
}
