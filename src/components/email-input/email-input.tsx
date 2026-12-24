import { useRef, useState } from "react"
import {
  Autocomplete,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "../autocomplete"
import { MatchedLabel } from "../combobox/parts"
import { ClearIcon } from "../input/clear-icon"
import { useFormReset } from "../shared/use-form-reset"
import { revealCompletion, useEmailSuggestions } from "./behavior"
import {
  emailInputControlClassName,
  emailInputIconButtonClassName,
  emailInputInputClassName,
  emailInputItemClassName,
  emailInputListClassName,
  emailInputListHeightClassName,
  emailInputPopupClassName,
} from "./styles"
import type { EmailInputProps } from "./types"

// Autocomplete, not Combobox: the value is the text, so an address on a domain outside the list is kept as
// typed. The suggestions are already filtered (`mode="none"`) and complete only the domain.
export function EmailInput(props: EmailInputProps) {
  const {
    size,
    className,
    placeholder,
    name,
    disabled,
    readOnly,
    required,
    invalid,
    clearable = false,
    clearLabel = "Clear",
    "aria-label": ariaLabel,
    "aria-describedby": ariaDescribedBy,
  } = props
  const inputRef = useRef<HTMLInputElement>(null)
  // The list lines up with the whole bordered control, not just the text input inside it.
  const [control, setControl] = useState<HTMLDivElement | null>(null)
  const [keyboard, setKeyboard] = useState(false)
  const { text, setText, reset, suggestions, open, requestOpen } = useEmailSuggestions(props)
  useFormReset(() => inputRef.current?.form, reset)

  return (
    <Autocomplete
      value={text}
      onValueChange={(next, details) => {
        setText(next)
        if (details.reason === "item-press") {
          const typed = text
          requestAnimationFrame(() => {
            if (inputRef.current?.value === next) revealCompletion(inputRef.current, typed)
          })
        }
      }}
      open={open}
      onOpenChange={(next) => requestOpen(next)}
      items={suggestions}
      itemToStringValue={(suggestion) => suggestion.value}
      mode="none"
      onItemHighlighted={(_item, details) => setKeyboard(details.reason === "keyboard")}
      name={name}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
    >
      <div
        ref={setControl}
        data-slot="input-group"
        className={emailInputControlClassName(size, className)}
      >
        <AutocompleteInput
          ref={inputRef}
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          placeholder={placeholder}
          aria-label={ariaLabel}
          aria-describedby={ariaDescribedBy}
          aria-invalid={invalid || undefined}
          onBlur={() => requestOpen(false)}
          className={emailInputInputClassName}
        />
        {clearable && (
          <AutocompleteClear aria-label={clearLabel} className={emailInputIconButtonClassName}>
            <ClearIcon />
          </AutocompleteClear>
        )}
      </div>
      <AutocompleteContent
        anchor={control}
        data-modality={keyboard ? "keyboard" : undefined}
        className={`${emailInputListHeightClassName} ${emailInputPopupClassName}`}
      >
        <AutocompleteList className={emailInputListClassName}>
          {suggestions.map((suggestion) => (
            <AutocompleteItem
              key={suggestion.value}
              data-option={suggestion.value}
              value={suggestion}
              className={emailInputItemClassName}
            >
              <MatchedLabel label={suggestion.label} query={text} />
            </AutocompleteItem>
          ))}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}
