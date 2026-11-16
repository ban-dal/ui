import { Autocomplete } from "@base-ui/react/autocomplete"
import { useMemo, useRef, useState } from "react"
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
  emailInputPositionedPopupClassName,
  emailInputPositionerClassName,
} from "../styles"
import type { EmailInputProps } from "../types"

// Autocomplete, not Combobox: the value is the text, so an address on a domain outside the list is kept as
// typed. The suggestions are computed here and handed over as `filteredItems`; they complete only the domain.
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
  const values = useMemo(() => suggestions.map((suggestion) => suggestion.value), [suggestions])

  return (
    <Autocomplete.Root
      items={values}
      filteredItems={values}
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
      name={name}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
    >
      <div ref={setControl} className={emailInputControlClassName(size, className)}>
        <Autocomplete.Input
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
          <Autocomplete.Clear aria-label={clearLabel} className={emailInputIconButtonClassName}>
            <ClearIcon />
          </Autocomplete.Clear>
        )}
      </div>
      <Autocomplete.Portal>
        <Autocomplete.Positioner anchor={control} sideOffset={4} className={`${emailInputPositionerClassName} ${emailInputListHeightClassName}`}>
          <Autocomplete.Popup ref={setPopup} className={`${emailInputPopupClassName} ${emailInputPositionedPopupClassName}`}>
            <Autocomplete.List className={emailInputListClassName}>
              {(item: string) => (
                <Autocomplete.Item key={item} data-option={item} value={item} className={emailInputItemClassName}>
                  <MatchedLabel label={item} query={text} />
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
            <LeavingRows rows={leaving} query={text} onDone={settle} />
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  )
}
