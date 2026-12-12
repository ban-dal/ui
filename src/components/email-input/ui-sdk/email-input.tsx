import {
  Autocomplete,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@ui-sdk/react/autocomplete"
import { useRef, useState } from "react"
import { LeavingRows, MatchedLabel } from "../../combobox/parts"
import { ClearIcon } from "../../input/clear-icon"
import { revealCompletion, useEmailSuggestions } from "../behavior"
import {
  emailInputControlClassName,
  emailInputIconButtonClassName,
  emailInputInputClassName,
  emailInputItemClassName,
  emailInputListClassName,
  emailInputListHeightClassName,
  emailInputPopupClassName,
} from "../styles"
import type { EmailInputProps } from "../types"

// Autocomplete, not Combobox: the value is the text, so an address on a domain outside the list is kept as
// typed. The suggestions are filtered here (`filter={false}`) and complete only the domain.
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
  const { text, setText, suggestions, open, requestOpen, setPopup, leaving, settle } = useEmailSuggestions(props)

  return (
    <Autocomplete
      value={text}
      onValueChange={(next, details) => {
        setText(next)
        if (details.reason === "item-press") {
          const typed = text
          requestAnimationFrame(() => revealCompletion(inputRef.current, typed))
        }
      }}
      open={open}
      onOpenChange={(next) => requestOpen(next)}
      filter={false}
      name={name}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
    >
      <div ref={setControl} className={emailInputControlClassName(size, className)}>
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
      <AutocompleteContent ref={setPopup} anchor={control} sideOffset={8} className={`${emailInputListHeightClassName} ${emailInputPopupClassName}`}>
        <AutocompleteList className={emailInputListClassName}>
          {suggestions.map((suggestion) => (
            <AutocompleteItem key={suggestion.value} data-option={suggestion.value} value={suggestion.value} className={emailInputItemClassName}>
              <MatchedLabel label={suggestion.label} query={text} />
            </AutocompleteItem>
          ))}
        </AutocompleteList>
        <LeavingRows rows={leaving} query={text} onDone={settle} />
      </AutocompleteContent>
    </Autocomplete>
  )
}
