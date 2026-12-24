import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { Star } from "lucide-react"
import { createContext, use, useRef, useState, type ComponentProps } from "react"
import { mergeClassName } from "../shared/class-name"
import { handle } from "../shared/handler"
import { useControlled } from "../shared/use-controlled"
import { useFormReset } from "../shared/use-form-reset"
import { ratingStyles as css } from "./styles"
import type { RatingProps } from "./types"

const ItemContext = createContext<{ value: number; label: string; filled: boolean } | null>(null)

export function Rating({
  value: controlled,
  defaultValue,
  onValueChange,
  max = 5,
  getItemLabel = (value) => value + "점",
  children = <RatingItem />,
  ...props
}: RatingProps) {
  const [value, setValue] = useControlled(controlled, defaultValue ?? null)
  const [hovered, setHovered] = useState<number | null>(null)
  const input = useRef<HTMLInputElement>(null)
  useFormReset(
    () => input.current?.form,
    () => setValue(defaultValue ?? null),
  )
  const shown = hovered ?? value ?? 0
  const locked = props.disabled || props.readOnly
  return (
    <RadioGroup
      data-slot="rating"
      {...props}
      className={mergeClassName(css.root, props.className)}
      // Base UI의 타입에는 없지만 null은 선택하지 않은 상태를 뜻한다.
      value={value as number}
      onValueChange={(next: number) => {
        setValue(next)
        onValueChange?.(next)
      }}
      inputRef={input}
      onPointerLeave={(event) => handle(event, props.onPointerLeave, () => setHovered(null))}
    >
      {Array.from({ length: max }, (_, index) => index + 1).map((item) => (
        <ItemContext
          key={item}
          value={{ value: item, label: getItemLabel(item), filled: item <= shown }}
        >
          <span
            data-slot="rating-slot"
            className={css.slot}
            onPointerEnter={(event) => event.pointerType === "mouse" && !locked && setHovered(item)}
          >
            {children}
          </span>
        </ItemContext>
      ))}
    </RadioGroup>
  )
}

export function RatingItem({
  children = <Star aria-hidden />,
  ...props
}: Omit<ComponentProps<typeof Radio.Root>, "value">) {
  const item = use(ItemContext)
  if (!item) throw new Error("RatingItem은 Rating 안에서 사용해야 합니다.")
  return (
    <Radio.Root
      data-slot="rating-item"
      data-filled={item.filled ? "" : undefined}
      aria-label={item.label}
      {...props}
      className={mergeClassName(css.item, props.className)}
      value={item.value}
    >
      {children}
    </Radio.Root>
  )
}
