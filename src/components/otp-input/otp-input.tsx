import { OTPField as Base } from "@base-ui/react/otp-field"
import type { ComponentPropsWithRef } from "react"
import { mergeClassName } from "../shared/class-name"
import { part } from "../shared/part"
import { resettable } from "../shared/resettable"
import { otpInputStyles as css } from "./styles"

export const OTPInput = part(resettable(Base.Root, { empty: () => "" }), "otp-input", css.root)
export const OTPInputSlot = part(Base.Input, "otp-input-slot", css.slot)
export const OTPInputSeparator = part(Base.Separator, "otp-input-separator", css.separator)

export function OTPInputGroup(props: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="otp-input-group"
      {...props}
      className={mergeClassName(css.group, props.className)}
    />
  )
}
