import { Button as BaseButton } from "@base-ui/react/button"
import { useState, type MouseEvent } from "react"
import { ButtonSpinner } from "../spinner"
import { buttonClassName, buttonLabelClassName } from "../styles"
import type { ButtonProps } from "../types"

// Base UI has no pending state, so this tracks the Promise from onClick to match the shared contract.
// Unlike ui-sdk, it doesn't announce slow actions to screen readers.
export function Button({
  variant,
  size,
  className,
  type = "button",
  disabled = false,
  focusableWhenDisabled = false,
  onClick,
  children,
  ...props
}: ButtonProps) {
  const [pending, setPending] = useState(false)

  function handleClick(event: MouseEvent<HTMLElement>) {
    if (pending) {
      event.preventDefault()
      return
    }
    const result = onClick?.(event)
    if (result instanceof Promise) {
      setPending(true)
      result.catch(() => {}).finally(() => setPending(false))
    }
  }

  return (
    <BaseButton
      {...props}
      type={type}
      disabled={disabled || pending}
      focusableWhenDisabled={focusableWhenDisabled || pending}
      aria-busy={pending || undefined}
      data-pending={pending ? "" : undefined}
      onClick={handleClick}
      className={buttonClassName(variant, size, className)}
    >
      <span className={buttonLabelClassName}>{children}</span>
      <ButtonSpinner />
    </BaseButton>
  )
}
