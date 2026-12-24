import { Input as BaseInput } from "@base-ui/react/input"
import { Slider } from "@base-ui/react/slider"
import { Pipette } from "lucide-react"
import {
  createContext,
  use,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentProps,
  type ComponentPropsWithRef,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react"
import { mergeClassName } from "../shared/class-name"
import { handle } from "../shared/handler"
import { useFormReset } from "../shared/use-form-reset"
import { parseHex, toHex, type HSVA } from "./color"
import { colorPickerStyles as css } from "./styles"
import type { ColorPickerProps, ColorPickerSliderProps, ColorPickerSwatchItemProps } from "./types"

interface State {
  color: HSVA
  hex: string
  disabled?: boolean
  set: (change: Partial<HSVA>) => void
}
const ColorPickerContext = createContext<State | null>(null)

function useColorPicker() {
  const context = use(ColorPickerContext)
  if (!context) throw new Error("ColorPicker 부품은 ColorPicker 안에서 사용해야 합니다.")
  return context
}

const black: HSVA = { h: 0, s: 0, v: 0, a: 1 }

export function ColorPicker({
  value,
  defaultValue = "#000000",
  onValueChange,
  name,
  disabled,
  className,
  style,
  children,
  ...props
}: ColorPickerProps) {
  // 무채색으로 바꿔도 고르던 색상을 잃지 않도록 16진수가 아니라 HSV로 기억한다.
  const [own, setOwn] = useState(() => parseHex(value ?? defaultValue) ?? black)
  const outside = value === undefined ? null : parseHex(value)
  const color = outside && toHex(outside) !== toHex(own) ? outside : own
  const hex = toHex(color)
  const input = useRef<HTMLInputElement>(null)
  useFormReset(
    () => input.current?.form,
    () => setOwn(parseHex(defaultValue) ?? black),
  )

  const set = (change: Partial<HSVA>) => {
    if (disabled) return
    const next = { ...color, ...change }
    setOwn(next)
    if (toHex(next) !== hex) onValueChange?.(toHex(next))
  }

  return (
    <ColorPickerContext value={{ color, hex, disabled, set }}>
      <div
        role="group"
        data-slot="color-picker"
        data-disabled={disabled ? "" : undefined}
        {...props}
        className={mergeClassName(css.root, className)}
        style={
          {
            "--color-picker-color": hex,
            "--color-picker-opaque": hex.slice(0, 7),
            "--color-picker-hue": toHex({ h: color.h, s: 1, v: 1, a: 1 }),
            ...style,
          } as CSSProperties
        }
      >
        {children}
        <input ref={input} type="hidden" name={name} value={hex} disabled={disabled} />
      </div>
    </ColorPickerContext>
  )
}

const percent = (value: number) => Math.round(value * 100)

/** 가로는 채도, 세로는 명도를 조절한다. */
export function ColorPickerArea(props: ComponentPropsWithRef<"div">) {
  const { color, disabled, set } = useColorPicker()
  const saturation = useRef<HTMLInputElement>(null)

  const pick = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const clamp = (value: number) => Math.min(1, Math.max(0, value))
    set({
      s: clamp((event.clientX - box.left) / box.width),
      v: clamp(1 - (event.clientY - box.top) / box.height),
    })
  }
  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.shiftKey ? 0.1 : 0.01
    const move = {
      ArrowLeft: { s: color.s - step },
      ArrowRight: { s: color.s + step },
      ArrowDown: { v: color.v - step },
      ArrowUp: { v: color.v + step },
    }[event.key]
    if (!move) return
    event.preventDefault()
    const [[channel, value]] = Object.entries(move)
    set({ [channel]: Math.min(1, Math.max(0, value)) })
  }

  return (
    <div
      data-slot="color-picker-area"
      {...props}
      className={mergeClassName(css.area, props.className)}
      onPointerDown={(event) =>
        handle(event, props.onPointerDown, (event) => {
          if (disabled || event.button !== 0) return
          // 기본 동작을 막아야 드래그 중에 글자가 선택되지 않고 포커스도 손잡이에 남는다.
          event.preventDefault()
          event.currentTarget.setPointerCapture(event.pointerId)
          saturation.current?.focus({ preventScroll: true })
          pick(event)
        })
      }
      onPointerMove={(event) =>
        handle(event, props.onPointerMove, (event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) pick(event)
        })
      }
    >
      <span
        data-slot="color-picker-area-thumb"
        className={css.areaThumb}
        style={{ left: percent(color.s) + "%", top: 100 - percent(color.v) + "%" }}
      >
        {/* 한 번에 두 값을 조절하는 역할은 없으므로 채도와 명도를 각각 슬라이더로 알린다. */}
        {(["s", "v"] as const).map((channel) => (
          <input
            key={channel}
            ref={channel === "s" ? saturation : undefined}
            type="range"
            min={0}
            max={100}
            aria-label={channel === "s" ? "채도" : "명도"}
            aria-valuetext={percent(color[channel]) + "%"}
            aria-orientation={channel === "s" ? "horizontal" : "vertical"}
            disabled={disabled}
            value={percent(color[channel])}
            onChange={(event) => set({ [channel]: Number(event.target.value) / 100 })}
            onKeyDown={onKeyDown}
          />
        ))}
      </span>
    </div>
  )
}

export function ColorPickerSlider({ channel = "hue", ...props }: ColorPickerSliderProps) {
  const { color, disabled, set } = useColorPicker()
  const hue = channel === "hue"
  return (
    <Slider.Root
      data-slot="color-picker-slider"
      data-channel={channel}
      min={0}
      max={hue ? 359 : 100}
      disabled={disabled}
      value={hue ? Math.round(color.h) % 360 : percent(color.a)}
      onValueChange={(value) => set(hue ? { h: value as number } : { a: (value as number) / 100 })}
      {...(props as Omit<ComponentProps<typeof Slider.Root>, "value" | "onValueChange">)}
    >
      <Slider.Control data-slot="color-picker-slider-control" className={css.sliderControl}>
        <Slider.Track data-slot="color-picker-slider-track" className={css.sliderTrack}>
          <Slider.Thumb
            data-slot="color-picker-slider-thumb"
            className={css.sliderThumb}
            aria-label={hue ? "색상" : "투명도"}
            getAriaValueText={(_, value) => value + (hue ? "도" : "%")}
          />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  )
}

/** 16진수 색을 직접 입력한다. 올바른 색이 아니면 바꾸지 않고, 포커스가 떠날 때 현재 색으로 되돌린다. */
export function ColorPickerInput(
  props: Omit<ComponentProps<typeof BaseInput>, "value" | "defaultValue" | "onValueChange">,
) {
  const { hex, disabled, set } = useColorPicker()
  const [draft, setDraft] = useState<string | null>(null)
  const commit = () => {
    const color = draft === null ? null : parseHex(draft)
    if (color) set(color)
    setDraft(null)
  }
  return (
    <BaseInput
      data-slot="color-picker-input"
      aria-label="16진수 색"
      spellCheck={false}
      autoComplete="off"
      disabled={disabled}
      {...props}
      className={mergeClassName(css.input, props.className)}
      value={draft ?? hex}
      onValueChange={(text) => {
        setDraft(text)
        // 세 자리는 여섯 자리를 입력하는 도중일 수 있어 끝까지 기다린다.
        const color = text.replace("#", "").length >= 6 ? parseHex(text) : null
        if (color) set(color)
      }}
      // Enter는 포커스를 옮기지 않고 폼을 제출하므로 그 전에 입력한 색을 확정한다.
      onKeyDown={(event) =>
        handle(event, props.onKeyDown, (event) => {
          if (event.key === "Enter") commit()
        })
      }
      onBlur={(event) => handle(event, props.onBlur, commit)}
    />
  )
}

/** 현재 색을 보여 준다. */
export function ColorPickerSwatch(props: ComponentPropsWithRef<"span">) {
  const { hex } = useColorPicker()
  return (
    <span
      data-slot="color-picker-swatch"
      role="img"
      aria-label={"현재 색 " + hex}
      {...props}
      className={mergeClassName(css.swatch, props.className)}
    />
  )
}

export function ColorPickerSwatches(props: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="color-picker-swatches"
      role="group"
      aria-label="추천 색"
      {...props}
      className={mergeClassName(css.swatches, props.className)}
    />
  )
}

export function ColorPickerSwatchItem({ value, style, ...props }: ColorPickerSwatchItemProps) {
  const { hex, disabled, set } = useColorPicker()
  const color = parseHex(value)
  return (
    <button
      type="button"
      data-slot="color-picker-swatch-item"
      aria-label={value}
      aria-pressed={color !== null && toHex(color) === hex}
      disabled={disabled}
      {...props}
      className={mergeClassName(css.swatchItem, props.className)}
      style={{ "--color-picker-color": value, ...style } as CSSProperties}
      onClick={(event) => handle(event, props.onClick, () => color && set(color))}
    />
  )
}

interface EyeDropper {
  open: () => Promise<{ sRGBHex: string }>
}
const noop = () => () => {}

/** 화면에서 색을 고른다. EyeDropper API가 없는 브라우저에서는 표시하지 않는다. */
export function ColorPickerEyeDropper({ children, ...props }: ComponentPropsWithRef<"button">) {
  const { disabled, color, set } = useColorPicker()
  const supported = useSyncExternalStore(
    noop,
    () => "EyeDropper" in window,
    () => false,
  )
  if (!supported) return null
  const pick = async () => {
    const { EyeDropper } = window as unknown as { EyeDropper: new () => EyeDropper }
    // Escape로 취소하면 거부된다. 고른 색이 없으므로 그대로 둔다.
    const result = await new EyeDropper().open().catch(() => null)
    const picked = result && parseHex(result.sRGBHex)
    if (picked) set({ ...picked, a: color.a })
  }
  return (
    <button
      type="button"
      data-slot="color-picker-eye-dropper"
      aria-label="화면에서 색 고르기"
      disabled={disabled}
      {...props}
      className={mergeClassName(css.eyeDropper, props.className)}
      onClick={(event) => handle(event, props.onClick, () => void pick())}
    >
      {children ?? <Pipette aria-hidden />}
    </button>
  )
}
