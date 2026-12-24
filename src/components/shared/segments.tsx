import {
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type ComponentPropsWithRef,
  type KeyboardEvent,
} from "react"
import { cx, mergeClassName } from "./class-name"
import field from "./field.module.css"
import { handle } from "./handler"
import { HiddenControl, labelIds } from "./hidden-control"
import { setRefs } from "./set-refs"
import css from "./segments.module.css"

export interface Segment {
  type: string
  label: string
  min: number
  max: number
  /** 화면에 채워 넣을 자릿수다. 다 채우면 다음 구간으로 넘어간다. */
  digits: number
  placeholder: string
  /** 숫자 대신 표시할 글자. 오전과 오후처럼 정해진 값에 쓴다. */
  options?: { value: number; label: string; keys: string }[]
}
export type SegmentValues = Record<string, number | null>

interface SegmentedInputProps extends Omit<
  ComponentPropsWithRef<"div">,
  "onChange" | "defaultValue"
> {
  slot: string
  segmentSlot: string
  /** 구간과 구간 사이의 글자를 화면에 표시할 순서로 나열한다. */
  layout: (Segment | string)[]
  value: string
  toValues: (value: string) => SegmentValues
  /** 구간이 모두 찼을 때 저장할 값으로 바꾼다. 일부가 비었으면 빈 문자열을 반환한다. */
  toValue: (values: SegmentValues) => string
  onValueChange: (value: string) => void
  onFormReset: () => void
  outOfRange?: boolean
  name?: string
  form?: string
  required?: boolean
  disabled?: boolean
  readOnly?: boolean
}

/** DateInput과 TimeInput이 함께 쓰는 구간 입력. 구간마다 숫자를 입력하거나 화살표로 조절한다. */
export function SegmentedInput({
  slot,
  segmentSlot,
  layout,
  value,
  toValues,
  toValue,
  onValueChange,
  onFormReset,
  outOfRange,
  name,
  form,
  required,
  disabled: ownDisabled,
  readOnly,
  id,
  ref,
  ...props
}: SegmentedInputProps) {
  const root = useRef<HTMLDivElement>(null)
  // 아직 값이 되지 않은 구간도 화면에 남겨 둔다. 바깥에서 값이 바뀌면 그 값으로 다시 채운다.
  const [draft, setDraft] = useState(() => ({ value, values: toValues(value) }))
  const values = draft.value === value ? draft.values : toValues(value)
  const typed = useRef("")
  const [labelledBy, setLabelledBy] = useState("")
  const named = props["aria-label"] || props["aria-labelledby"]
  const segments = layout.filter((item) => typeof item !== "string")

  useLayoutEffect(() => {
    if (!named) setLabelledBy(labelIds(root.current))
  }, [named])

  const inputs = () =>
    Array.from(root.current?.querySelectorAll<HTMLInputElement>("[data-segment]") ?? [])
  const move = (step: number) => {
    const all = inputs()
    all[all.indexOf(document.activeElement as HTMLInputElement) + step]?.focus()
  }
  const commit = (next: SegmentValues) => {
    const result = toValue(next)
    // 2월 31일처럼 없는 날짜는 말일로 고쳐 저장하므로 화면도 저장한 값에 맞춘다.
    setDraft({ value: result, values: result ? toValues(result) : next })
    if (result !== value) onValueChange(result)
  }
  const set = (segment: Segment, next: number | null) => commit({ ...values, [segment.type]: next })

  const push = (segment: Segment, text: string) => {
    const option = segment.options?.find((item) => item.keys.includes(text.toLowerCase()))
    if (option) {
      set(segment, option.value)
      return move(1)
    }
    // "1:30"처럼 구분 기호를 함께 입력하면 지금까지 입력한 숫자로 구간을 마친다.
    if (typed.current && /[^\p{L}\d]/u.test(text)) return move(1)
    if (segment.options || !/^\d$/.test(text)) return
    let buffer = typed.current + text
    if (Number(buffer) > segment.max) buffer = text
    typed.current = buffer
    const number = Number(buffer)
    const done = buffer.length >= segment.digits || number * 10 > segment.max
    if (number >= segment.min || !done) set(segment, number >= segment.min ? number : null)
    if (done) {
      typed.current = ""
      move(1)
    }
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>, segment: Segment) => {
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl"
    const current = values[segment.type]
    const span = segment.max - segment.min + 1
    const actions: Record<string, () => void> = {
      ArrowLeft: () => move(rtl ? 1 : -1),
      ArrowRight: () => move(rtl ? -1 : 1),
      ArrowUp: () => step(1),
      ArrowDown: () => step(-1),
      Home: () => edit(() => set(segment, segment.min)),
      End: () => edit(() => set(segment, segment.max)),
      Backspace: () => edit(() => (current == null ? move(-1) : set(segment, null))),
      Delete: () => edit(() => set(segment, null)),
    }
    const edit = (action: () => void) => {
      if (!readOnly) action()
    }
    const step = (by: number) =>
      edit(() =>
        set(
          segment,
          current == null
            ? (initial(segment) ?? segment.min)
            : segment.min + ((current - segment.min + by + span) % span),
        ),
      )
    if (event.metaKey || event.ctrlKey || event.altKey || !actions[event.key]) return
    event.preventDefault()
    typed.current = ""
    actions[event.key]()
  }

  const onPaste = (event: ClipboardEvent<HTMLDivElement>) => {
    event.preventDefault()
    if (readOnly) return
    const next = toValues(event.clipboardData.getData("text").trim())
    if (toValue(next)) commit(next)
  }

  return (
    <HiddenControl
      value={value}
      {...{ id, name, form, required, disabled: ownDisabled }}
      onFocus={() => inputs()[0]?.focus()}
      onFormReset={() => {
        onFormReset()
        // 일부만 입력해 아직 값이 되지 않은 구간도 비운다.
        setDraft({ value, values: toValues(value) })
      }}
    >
      {({ input, disabled, invalid, describedBy, onBlur }) => (
        <div
          role="group"
          data-slot={slot}
          data-disabled={disabled || undefined}
          data-readonly={readOnly || undefined}
          data-invalid={invalid || outOfRange || undefined}
          aria-labelledby={named ? undefined : labelledBy || undefined}
          aria-describedby={describedBy}
          {...props}
          className={mergeClassName(cx(field.surface, field.states, field.frame), props.className)}
          ref={(node) => setRefs(node, root, ref)}
          onPaste={(event) => handle(event, props.onPaste, onPaste)}
          onBlur={(event) => {
            props.onBlur?.(event)
            if (!event.currentTarget.contains(event.relatedTarget)) onBlur(event)
          }}
        >
          {input}
          {layout.map((item, index) => {
            if (typeof item === "string")
              return (
                <span
                  key={index}
                  data-slot={segmentSlot}
                  className={css.segment}
                  data-type="literal"
                  aria-hidden
                >
                  {item}
                </span>
              )
            const current = values[item.type]
            const option = item.options?.find((entry) => entry.value === current)
            const text =
              current == null ? "" : (option?.label ?? String(current).padStart(item.digits, "0"))
            return (
              <input
                key={item.type}
                data-slot={segmentSlot}
                className={css.segment}
                data-segment=""
                data-type={item.type}
                role="spinbutton"
                inputMode={item.options ? "text" : "numeric"}
                autoComplete="off"
                enterKeyHint={item === segments.at(-1) ? "done" : "next"}
                aria-label={item.label}
                aria-valuemin={item.min}
                aria-valuemax={item.max}
                aria-valuenow={current ?? undefined}
                aria-valuetext={text || "비어 있음"}
                aria-invalid={invalid || outOfRange || undefined}
                aria-readonly={readOnly || undefined}
                disabled={disabled}
                readOnly={readOnly}
                placeholder={item.placeholder}
                value={text}
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  // 모바일 키보드는 keydown에 글자를 알려 주지 않아 input 이벤트로 받는다.
                  const { data } = event.nativeEvent as InputEvent
                  if (data) push(item, data.slice(-1))
                  else set(item, null)
                }}
                onKeyDown={(event) => onKeyDown(event, item)}
                onFocus={(event) => {
                  typed.current = ""
                  event.currentTarget.select()
                }}
              />
            )
          })}
        </div>
      )}
    </HiddenControl>
  )
}

/** 빈 구간에서 화살표를 누르면 현재 날짜와 시각에서 시작한다. */
function initial({ type, max }: Segment): number | undefined {
  const now = new Date()
  const hour = now.getHours()
  return {
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    day: now.getDate(),
    dayPeriod: hour < 12 ? 0 : 1,
    hour: max === 12 ? hour % 12 || 12 : hour,
    minute: now.getMinutes(),
  }[type]
}
