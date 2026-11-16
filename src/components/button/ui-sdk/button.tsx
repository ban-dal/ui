import { Button as UiSdkButton } from "@ui-sdk/react/button"
import { ButtonSpinner } from "../spinner"
import { buttonClassName, buttonLabelClassName } from "../styles"
import type { ButtonProps } from "../types"

export function Button({ variant, size, className, type = "button", children, ...props }: ButtonProps) {
  return (
    <UiSdkButton {...props} type={type} className={buttonClassName(variant, size, className)}>
      <span className={buttonLabelClassName}>{children}</span>
      <ButtonSpinner />
    </UiSdkButton>
  )
}
