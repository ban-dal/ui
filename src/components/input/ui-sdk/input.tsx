import { Input as UiSdkInput, InputClear, InputGroup } from "@ui-sdk/react/input"
import { ClearIcon } from "../clear-icon"
import { inputAddonClassName, inputClassName, inputClearClassName, inputGroupClassName } from "../styles"
import type { InputProps } from "../types"

export function Input({
  size,
  className,
  type = "text",
  invalid,
  onValueChange,
  startAddon,
  endAddon,
  clearable = false,
  clearLabel = "Clear",
  ...props
}: InputProps) {
  return (
    <InputGroup className={inputGroupClassName(size, className)}>
      {startAddon != null && <span className={inputAddonClassName}>{startAddon}</span>}
      <UiSdkInput
        {...props}
        type={type}
        aria-invalid={invalid || undefined}
        onValueChange={onValueChange && ((value) => onValueChange(value))}
        className={inputClassName}
      />
      {clearable && (
        <InputClear aria-label={clearLabel} className={inputClearClassName}>
          <ClearIcon />
        </InputClear>
      )}
      {endAddon != null && <span className={inputAddonClassName}>{endAddon}</span>}
    </InputGroup>
  )
}
