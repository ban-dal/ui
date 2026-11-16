import { Button as UiSdkButton } from "@ui-sdk/react/button"
import { buttonClassName } from "../styles"
import type { ButtonProps } from "../types"

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <UiSdkButton {...props} type={type} className={buttonClassName(variant, size, className)} />
}
