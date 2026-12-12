import { Button as UiSdkButton } from "@ui-sdk/react/button"
import { ButtonSpinner } from "../spinner"
import { buttonClassName, buttonLabelClassName } from "../styles"
import type { ButtonProps } from "../types"

export function Button({
  loadingText = "처리 중",
  variant,
  size,
  className,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <UiSdkButton
      pendingAnnouncement={loadingText}
      {...props}
      type={type}
      className={buttonClassName(variant, size, className)}
    >
      <span className={buttonLabelClassName}>{children}</span>
      <ButtonSpinner text={loadingText} />
    </UiSdkButton>
  )
}
