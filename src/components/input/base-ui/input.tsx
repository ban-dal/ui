import { Input as BaseInput } from "@base-ui/react/input"
import { useEffect, useRef, useState, type MouseEvent } from "react"
import { ClearIcon } from "../clear-icon"
import { inputAddonClassName, inputClassName, inputClearClassName, inputGroupClassName } from "../styles"
import type { InputProps } from "../types"

const setNativeValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!

// Base UI has no input group or clear button, so this builds them to match ui-sdk's InputGroup and InputClear:
// pressing addon text focuses the input, and the clear button shows only while there is editable text.
// Clearing writes the native value and fires `input`, so React, Base UI and controlled state all see a normal edit.
export function Input({
  size,
  className,
  type = "text",
  invalid,
  value,
  defaultValue,
  onValueChange,
  disabled = false,
  readOnly = false,
  startAddon,
  endAddon,
  clearable = false,
  clearLabel = "Clear",
  ...props
}: InputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uncontrolledFilled, setUncontrolledFilled] = useState(() => (defaultValue ?? "") !== "")
  const filled = value !== undefined ? value !== "" : uncontrolledFilled

  // A form reset restores the default value without an input event.
  useEffect(() => {
    const form = inputRef.current?.form
    if (!form) return
    const onReset = () => setTimeout(() => setUncontrolledFilled((inputRef.current?.value ?? "") !== ""))
    form.addEventListener("reset", onReset)
    return () => form.removeEventListener("reset", onReset)
  }, [])

  function focusFromAddon(event: MouseEvent<HTMLDivElement>) {
    const input = inputRef.current
    if (!input || event.target === input || (event.target as Element).closest("button")) return
    event.preventDefault()
    input.focus()
  }

  function clear() {
    const input = inputRef.current
    if (!input) return
    setNativeValue.call(input, "")
    input.dispatchEvent(new Event("input", { bubbles: true }))
    input.focus()
  }

  return (
    <div
      data-disabled={disabled ? "" : undefined}
      data-readonly={readOnly ? "" : undefined}
      data-filled={filled ? "" : undefined}
      onMouseDown={focusFromAddon}
      className={inputGroupClassName(size, className)}
    >
      {startAddon != null && <span className={inputAddonClassName}>{startAddon}</span>}
      <BaseInput
        {...props}
        ref={inputRef}
        type={type}
        value={value}
        defaultValue={defaultValue}
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={invalid || undefined}
        onValueChange={(next) => {
          setUncontrolledFilled(next !== "")
          onValueChange?.(next)
        }}
        className={inputClassName}
      />
      {clearable && filled && !disabled && !readOnly && (
        <button type="button" aria-label={clearLabel} onClick={clear} className={inputClearClassName}>
          <ClearIcon />
        </button>
      )}
      {endAddon != null && <span className={inputAddonClassName}>{endAddon}</span>}
    </div>
  )
}
