import { Input as BaseInput } from "@base-ui/react/input"
import { useRef } from "react"
import { ClearIcon } from "./clear-icon"
import {
  inputAddonClassName,
  inputClassName,
  inputClearClassName,
  inputGroupClassName,
} from "./styles"
import type { InputProps } from "./types"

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
  placeholder,
  ...props
}: InputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  return (
    <div
      data-slot="input-group"
      className={inputGroupClassName(size, className)}
      onMouseDown={(event) => {
        // 아이콘이나 여백을 눌러도 입력창의 포커스를 유지한다.
        if ((event.target as Element).closest("input, button, a")) return
        event.preventDefault()
        inputRef.current?.focus()
      }}
    >
      {startAddon != null && <span className={inputAddonClassName}>{startAddon}</span>}
      <BaseInput
        {...props}
        ref={inputRef}
        data-slot="input"
        type={type}
        // 지우기 버튼은 :placeholder-shown으로 숨기므로 안내 문구가 없어도 빈칸을 넣는다.
        placeholder={placeholder ?? (clearable ? " " : undefined)}
        aria-invalid={invalid || undefined}
        onValueChange={onValueChange && ((value) => onValueChange(value))}
        className={inputClassName}
      />
      {clearable && (
        <button
          type="button"
          data-slot="input-clear"
          aria-label={clearLabel}
          className={inputClearClassName}
          onClick={() => clear(inputRef.current)}
        >
          <ClearIcon />
        </button>
      )}
      {endAddon != null && <span className={inputAddonClassName}>{endAddon}</span>}
    </div>
  )
}

/** 직접 지운 것과 같은 input 이벤트를 보내 제어 여부와 관계없이 onValueChange를 실행한다. */
function clear(input: HTMLInputElement | null) {
  if (!input) return
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(input, "")
  input.dispatchEvent(new Event("input", { bubbles: true }))
  input.focus()
}
