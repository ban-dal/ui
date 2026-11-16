import {
  Combobox as UiSdkCombobox,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxTrigger,
} from "@ui-sdk/react/combobox"
import { useMemo, useRef, useState, type FormEvent } from "react"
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
} from "../styles"
import type { ComboboxProps } from "../types"

// ui-sdk (0.1.0-beta.3) breaks a Hangul syllable on the first keystroke: setQuery marks the store dirty
// before it stores the new query, and the input's store subscriber writes the old query back into the input,
// which ends the IME composition ("부" becomes "ㅂ부"). Controlling `query` with the live input text, set in
// the capture phase so it lands before ui-sdk's own input listener, keeps the store and the input equal, so
// that write never changes anything. Filtering also runs on the live text (`filter={false}` plus our own
// matched list), so the list narrows while a syllable is still composing.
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
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? null)
  const selected = value !== undefined ? value : uncontrolledValue
  const { text, setText, query, visibleOptions } = useComboboxSearch(options, selected == null ? undefined : labels.get(selected))
  const { onOpenChange, setPopup, leaving, settle } = useListMotion(visibleOptions)

  return (
    <UiSdkCombobox
      {...props}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next: string | null, details) => {
        setUncontrolledValue(next)
        onValueChange?.(next)
        if (next != null && details.reason === "item-press") requestAnimationFrame(() => animateCommittedText(inputRef.current))
      }}
      query={text}
      onQueryChange={(next) => setText(next)}
      onOpenChange={(next) => onOpenChange(next)}
      filter={false}
      itemToLabel={(item: string) => labels.get(item) ?? item}
      autoHighlight
    >
      <div
        ref={setControl}
        onInputCapture={(event: FormEvent<HTMLDivElement>) => setText((event.target as HTMLInputElement).value)}
        className={comboboxControlClassName(size, className)}
      >
        <ComboboxInput
          ref={inputRef}
          placeholder={placeholder}
          aria-label={ariaLabel}
          aria-describedby={ariaDescribedBy}
          aria-invalid={invalid || undefined}
          className={comboboxInputClassName}
        />
        {clearable && (
          <ComboboxClear aria-label={clearLabel} className={comboboxIconButtonClassName}>
            <ClearIcon />
          </ComboboxClear>
        )}
        <ComboboxTrigger aria-label={triggerLabel} className={comboboxIconButtonClassName}>
          <ChevronIcon className={comboboxChevronClassName} />
        </ComboboxTrigger>
      </div>
      <ComboboxContent ref={setPopup} anchor={control} sideOffset={4} className={`${comboboxListHeightClassName} ${comboboxPopupClassName}`}>
        <ComboboxEmpty className={comboboxEmptyClassName}>{emptyMessage}</ComboboxEmpty>
        <ComboboxList className={comboboxListClassName}>
          {visibleOptions.map((option) => (
            <ComboboxItem
              key={option.value}
              data-option={option.value}
              value={option.value}
              label={option.label}
              disabled={option.disabled}
              className={comboboxItemClassName}
            >
              <MatchedLabel label={option.label} query={query} />
              <ComboboxItemIndicator className={comboboxItemIndicatorClassName}>
                <CheckIcon />
              </ComboboxItemIndicator>
            </ComboboxItem>
          ))}
        </ComboboxList>
        <LeavingRows rows={leaving} query={query} onDone={settle} />
      </ComboboxContent>
    </UiSdkCombobox>
  )
}
