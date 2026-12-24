import { Button as BaseButton } from "@base-ui/react/button"
import { useEffect, useRef, useState, type MouseEvent } from "react"
import { announce } from "../shared/announce"
import { ButtonSpinner } from "./spinner"
import { buttonClassName, buttonLabelClassName } from "./styles"
import type { ButtonProps } from "./types"

export function Button({
  loadingText = "처리 중",
  variant,
  size,
  className,
  type = "button",
  disabled,
  focusableWhenDisabled,
  onClick,
  children,
  ...props
}: ButtonProps) {
  const [pending, run] = usePending(onClick, loadingText)
  return (
    <BaseButton
      data-slot="button"
      {...props}
      type={type}
      disabled={disabled || pending}
      focusableWhenDisabled={focusableWhenDisabled || pending}
      aria-busy={pending || undefined}
      data-pending={pending ? "" : undefined}
      onClick={run}
      className={buttonClassName(variant, size, className)}
    >
      <span className={buttonLabelClassName}>{children}</span>
      <ButtonSpinner text={loadingText} />
    </BaseButton>
  )
}

/** onClick이 Promise를 반환하면 끝날 때까지 다시 실행하지 않는다. */
function usePending(onClick: ButtonProps["onClick"], loadingText: string) {
  const [pending, setPending] = useState(false)
  const running = useRef(false)

  useEffect(() => {
    if (!pending || !loadingText) return
    // 금방 끝나는 작업까지 읽어 주지 않도록 1초를 기다린다.
    const timer = setTimeout(() => announce(loadingText), 1000)
    return () => clearTimeout(timer)
  }, [pending, loadingText])

  const run = (event: MouseEvent<HTMLElement>) => {
    if (running.current) return
    const result = onClick?.(event)
    if (!(result instanceof Promise)) return
    running.current = true
    setPending(true)
    const settle = () => {
      running.current = false
      setPending(false)
    }
    // 실패해도 버튼은 다시 누를 수 있게 한다. 오류는 삼키지 않고 앱으로 전달된다.
    void result.finally(settle)
  }
  return [pending, run] as const
}
