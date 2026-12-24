import { Select as Base } from "@base-ui/react/select"
import { createContext, use, useMemo, useRef, type ComponentPropsWithRef } from "react"
import { mergeClassName } from "../shared/class-name"
import { setRefs } from "../shared/set-refs"
import { part } from "../shared/part"
import { splitPlacement } from "../shared/placement"
import { useControlled } from "../shared/use-controlled"
import { useFormReset } from "../shared/use-form-reset"
import { collectLabels } from "./labels"
import { selectStyles as css } from "./styles"
import type { SelectClearProps, SelectContentProps, SelectProps } from "./types"

const ClearContext = createContext<{
  empty: boolean
  disabled?: boolean
  clear: () => void
} | null>(null)

export const SelectLabel = part(Base.Label, "select-label", css.label)
export const SelectTrigger = part(Base.Trigger, "select-trigger", css.trigger)
export const SelectValue = part(Base.Value, "select-value", css.value)
export const SelectItem = part(Base.Item, "select-item", css.item)
export const SelectItemIndicator = part(
  Base.ItemIndicator,
  "select-item-indicator",
  css.itemIndicator,
  { children: null },
)
export const SelectItemText = part(Base.ItemText, "select-item-text", css.itemText)
export const SelectGroup = part(Base.Group, "select-group")
export const SelectGroupLabel = part(Base.GroupLabel, "select-group-label", css.groupLabel)
export const SelectSeparator = part(Base.Separator, "select-separator", css.separator)

/** Select를 감싸면 SelectInput에 입력한 글자로 SelectList의 항목을 좁힌다. */
export const SelectFilterProvider = Base.FilterProvider
export const SelectInput = part(Base.Input, "select-input", css.input)
export const SelectInputClear = part(Base.Clear, "select-input-clear")
export const SelectEmpty = part(Base.Empty, "select-empty", css.empty)
export const SelectList = part(Base.List, "select-list", css.list)

export function Select<Value, Multiple extends boolean | undefined = false>({
  value,
  defaultValue,
  onValueChange,
  items,
  children,
  ...props
}: SelectProps<Value, Multiple>) {
  type Selected = NonNullable<typeof value> | null
  const initial = (defaultValue ?? (props.multiple ? [] : null)) as Selected
  const [selected, setSelected] = useControlled<Selected>(value as Selected | undefined, initial)
  const input = useRef<HTMLInputElement>(null)
  useFormReset(
    () => input.current?.form,
    () => setSelected(initial),
  )
  const labels = useMemo(
    () => items ?? collectLabels(children, SelectItem, SelectItemIndicator, SelectItemText),
    [items, children],
  )
  const change: NonNullable<typeof onValueChange> = (next, details) => {
    onValueChange?.(next, details)
    if (!details.isCanceled) setSelected(next as Selected)
  }
  return (
    <Base.Root
      {...props}
      inputRef={(node) => setRefs(node, input, props.inputRef)}
      items={labels}
      value={selected as typeof value}
      defaultValue={defaultValue}
      onValueChange={change}
    >
      <ClearContext
        value={{
          empty: selected == null || (Array.isArray(selected) && !selected.length),
          disabled: props.disabled || props.readOnly,
          clear: () => {
            const next = (props.multiple ? [] : null) as Parameters<typeof change>[0]
            const details = {
              reason: "none",
              event: new Event("clear"),
              isCanceled: false,
              cancel() {
                details.isCanceled = true
              },
            }
            change(next, details as unknown as Parameters<typeof change>[1])
          },
        }}
      >
        {children}
      </ClearContext>
    </Base.Root>
  )
}

/** 선택을 비운다. 선택한 값이 없으면 표시하지 않는다. */
export function SelectClear({ onClick, ...props }: SelectClearProps) {
  const context = use(ClearContext)
  if (!context) throw new Error("SelectClear는 Select 안에서 사용해야 합니다.")
  if (context.empty) return null
  return (
    <button
      type="button"
      data-slot="select-clear"
      disabled={context.disabled}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        // 버튼이 사라지면 포커스를 잃으므로 먼저 트리거로 옮긴다.
        event.currentTarget.parentElement
          ?.querySelector<HTMLElement>('[data-slot="select-trigger"]')
          ?.focus()
        context.clear()
      }}
      {...props}
      className={mergeClassName(css.clear, props.className)}
    />
  )
}

export function SelectContent(props: SelectContentProps) {
  const { container, positioner, popup } = splitPlacement(props)
  return (
    <Base.Portal container={container}>
      <Base.Positioner
        data-slot="positioner"
        alignItemWithTrigger={false}
        {...positioner}
        className={css.positioner}
      >
        <Base.Popup
          data-slot="select-content"
          {...popup}
          className={mergeClassName(css.content, popup.className)}
        />
      </Base.Positioner>
    </Base.Portal>
  )
}

export function SelectItemIcon(props: ComponentPropsWithRef<"span">) {
  return (
    <span
      data-slot="select-item-icon"
      aria-hidden
      {...props}
      className={mergeClassName(css.itemIcon, props.className)}
    />
  )
}
