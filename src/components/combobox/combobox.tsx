import { Combobox as Base } from "@base-ui/react/combobox"
import { useMemo, useRef, useState, type FormEvent } from "react"
import { ClearIcon } from "../input/clear-icon"
import popup from "../shared/popup.module.css"
import { useFormReset } from "../shared/use-form-reset"
import { animateCommittedText, useComboboxSearch } from "./behavior"
import { CheckIcon, ChevronIcon, MatchedLabel } from "./parts"
import {
  comboboxChevronClassName,
  comboboxControlClassName,
  comboboxEmptyClassName,
  comboboxIconButtonClassName,
  comboboxInputClassName,
  comboboxItemClassName,
  comboboxItemIndicatorClassName,
  comboboxListClassName,
  comboboxListHeightClassName,
  comboboxPopupClassName,
} from "./styles"
import type { ComboboxProps } from "./types"

// Base UI는 한글 음절 조합이 끝난 뒤에 검색어를 갱신한다. 조합 중에도 목록을 좁히려고
// input 이벤트에서 읽은 글자로 직접 거른 결과를 filteredItems에 넘긴다.
export function Combobox({
  options,
  value,
  defaultValue,
  onValueChange,
  size,
  className,
  placeholder,
  invalid,
  clearable = false,
  clearLabel = "Clear",
  triggerLabel = "Show options",
  emptyMessage = "No results",
  "aria-label": ariaLabel,
  "aria-describedby": ariaDescribedBy,
  ...props
}: ComboboxProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [keyboard, setKeyboard] = useState(false)
  // The list lines up with the whole bordered control, not just the text input inside it.
  const [control, setControl] = useState<HTMLDivElement | null>(null)
  const labels = useMemo(
    () => new Map(options.map((option) => [option.value, option.label])),
    [options],
  )
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? null)
  const selected = value !== undefined ? value : uncontrolledValue
  const labelOf = (item: string | null) => (item == null ? "" : labels.get(item))
  const { text, setText, query, visibleOptions } = useComboboxSearch(options, labelOf(selected))
  const hiddenRef = useRef<HTMLInputElement>(null)
  useFormReset(
    () => hiddenRef.current?.form,
    () => {
      const initial = defaultValue ?? null
      setUncontrolledValue(initial)
      setText(labelOf(value !== undefined ? value : initial) ?? "")
    },
  )

  const values = useMemo(() => options.map((option) => option.value), [options])

  return (
    <Base.Root
      {...props}
      inputRef={hiddenRef}
      items={values}
      filteredItems={visibleOptions.map((option) => option.value)}
      value={selected}
      onValueChange={(next: string | null, details) => {
        setUncontrolledValue(next)
        onValueChange?.(next)
        if (next != null && details.reason === "item-press")
          requestAnimationFrame(() => animateCommittedText(inputRef.current))
      }}
      inputValue={text}
      onInputValueChange={(next) => setText(next)}
      itemToStringLabel={(item: string) => labels.get(item) ?? item}
      onItemHighlighted={(_item, details) => setKeyboard(details.reason === "keyboard")}
      autoHighlight
    >
      <Base.InputGroup
        ref={setControl}
        data-slot="input-group"
        // 캡처 단계에서 받으면 Base UI가 새 글자를 읽기 전에 다시 렌더링되어 조합이 끊긴다.
        onInput={(event: FormEvent<HTMLDivElement>) =>
          setText((event.target as HTMLInputElement).value)
        }
        className={comboboxControlClassName(size, className)}
      >
        <Base.Input
          ref={inputRef}
          data-slot="combobox-input"
          placeholder={placeholder}
          aria-label={ariaLabel}
          aria-describedby={ariaDescribedBy}
          aria-invalid={invalid || undefined}
          className={comboboxInputClassName}
        />
        {clearable && (
          <Base.Clear
            data-slot="combobox-clear"
            aria-label={clearLabel}
            className={comboboxIconButtonClassName}
          >
            <ClearIcon />
          </Base.Clear>
        )}
        <Base.Trigger
          data-slot="combobox-trigger"
          aria-label={triggerLabel}
          className={comboboxIconButtonClassName}
        >
          <ChevronIcon className={comboboxChevronClassName} />
        </Base.Trigger>
      </Base.InputGroup>
      <Base.Portal>
        <Base.Positioner
          data-slot="positioner"
          className={popup.positioner}
          anchor={control}
          sideOffset={8}
        >
          <Base.Popup
            data-slot="combobox-content"
            data-modality={keyboard ? "keyboard" : undefined}
            className={`${comboboxListHeightClassName} ${comboboxPopupClassName}`}
          >
            <Base.Empty data-slot="combobox-empty" className={comboboxEmptyClassName}>
              {emptyMessage}
            </Base.Empty>
            <Base.List data-slot="combobox-list" className={comboboxListClassName}>
              {visibleOptions.map((option, index) => (
                <Base.Item
                  key={option.value}
                  index={index}
                  data-slot="combobox-item"
                  data-option={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  className={comboboxItemClassName}
                >
                  <MatchedLabel label={option.label} query={query} />
                  <Base.ItemIndicator
                    data-slot="combobox-item-indicator"
                    className={comboboxItemIndicatorClassName}
                  >
                    <CheckIcon />
                  </Base.ItemIndicator>
                </Base.Item>
              ))}
            </Base.List>
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  )
}
