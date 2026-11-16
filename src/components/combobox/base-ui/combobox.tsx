import { Combobox as BaseCombobox } from "@base-ui/react/combobox"
import { useMemo, useRef, useState, type KeyboardEvent } from "react"
import { ClearIcon } from "../../input/clear-icon"
import { animateCommittedText, useComboboxSearch, useListMotion } from "../behavior"
import { CheckIcon, ChevronIcon, LeavingRows, MatchedLabel } from "../parts"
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
  comboboxPositionedPopupClassName,
  comboboxPositionerClassName,
} from "../styles"
import type { ComboboxProps } from "../types"

const navigationKeys = new Set(["ArrowDown", "ArrowUp", "Home", "End", "PageDown", "PageUp"])

// Base UI doesn't say whether the keyboard or the pointer moved the highlight, which the item styles need
// (arrow keys move it instantly, the pointer leaves a short fade). This tracks it as ui-sdk's data-modality does.
// Base UI keeps a Hangul composition intact but only filters once a syllable is committed, so the list is
// filtered here from the live input text (`filteredItems`), the same way as the ui-sdk wrapper.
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
  // The list lines up with the whole bordered control, not just the text input inside it.
  const [control, setControl] = useState<HTMLDivElement | null>(null)
  const labels = useMemo(() => new Map(options.map((option) => [option.value, option.label])), [options])
  const values = useMemo(() => options.map((option) => option.value), [options])
  const disabledValues = useMemo(() => new Set(options.filter((option) => option.disabled).map((option) => option.value)), [options])
  const labelOf = (item: string) => labels.get(item) ?? item

  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? null)
  const selected = value !== undefined ? value : uncontrolledValue
  const { setText, query, visibleOptions } = useComboboxSearch(options, selected == null ? undefined : labels.get(selected))
  const visibleValues = useMemo(() => visibleOptions.map((option) => option.value), [visibleOptions])
  const [modality, setModality] = useState<"keyboard" | "pointer">("pointer")
  const { onOpenChange, setPopup, leaving, settle } = useListMotion(visibleOptions)

  return (
    <BaseCombobox.Root
      {...props}
      items={values}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next: string | null, details) => {
        setUncontrolledValue(next)
        onValueChange?.(next)
        if (next != null && details.reason === "item-press") requestAnimationFrame(() => animateCommittedText(inputRef.current))
      }}
      onInputValueChange={(next) => setText(next)}
      filteredItems={visibleValues}
      onOpenChange={(next) => onOpenChange(next)}
      itemToStringLabel={labelOf}
      autoHighlight
    >
      <div ref={setControl} onInput={(event) => setText((event.target as HTMLInputElement).value)} className={comboboxControlClassName(size, className)}>
        <BaseCombobox.Input
          ref={inputRef}
          placeholder={placeholder}
          aria-label={ariaLabel}
          aria-describedby={ariaDescribedBy}
          aria-invalid={invalid || undefined}
          onKeyDown={(event: KeyboardEvent) => navigationKeys.has(event.key) && setModality("keyboard")}
          className={comboboxInputClassName}
        />
        {clearable && (
          <BaseCombobox.Clear aria-label={clearLabel} className={comboboxIconButtonClassName}>
            <ClearIcon />
          </BaseCombobox.Clear>
        )}
        <BaseCombobox.Trigger aria-label={triggerLabel} className={comboboxIconButtonClassName}>
          <ChevronIcon className={comboboxChevronClassName} />
        </BaseCombobox.Trigger>
      </div>
      <BaseCombobox.Portal>
        <BaseCombobox.Positioner anchor={control} sideOffset={4} className={`${comboboxPositionerClassName} ${comboboxListHeightClassName}`}>
          <BaseCombobox.Popup
            ref={setPopup}
            data-modality={modality}
            onPointerMove={() => setModality("pointer")}
            className={`${comboboxPopupClassName} ${comboboxPositionedPopupClassName}`}
          >
            <BaseCombobox.Empty className={comboboxEmptyClassName}>{emptyMessage}</BaseCombobox.Empty>
            <BaseCombobox.List className={comboboxListClassName}>
              {(item: string) => (
                <BaseCombobox.Item key={item} data-option={item} value={item} disabled={disabledValues.has(item)} className={comboboxItemClassName}>
                  <MatchedLabel label={labelOf(item)} query={query} />
                  <BaseCombobox.ItemIndicator className={comboboxItemIndicatorClassName}>
                    <CheckIcon />
                  </BaseCombobox.ItemIndicator>
                </BaseCombobox.Item>
              )}
            </BaseCombobox.List>
            <LeavingRows rows={leaving} query={query} onDone={settle} />
          </BaseCombobox.Popup>
        </BaseCombobox.Positioner>
      </BaseCombobox.Portal>
    </BaseCombobox.Root>
  )
}
