import { PasswordFieldPreview as Base } from "@base-ui/react/password-field"
import { Eye, EyeOff } from "lucide-react"
import type { ComponentProps } from "react"
import { mergeClassName } from "../shared/class-name"
import { part } from "../shared/part"
import { passwordInputStyles as css } from "./styles"
import type { PasswordInputProps } from "./types"

export function PasswordInput({
  id,
  revealed,
  defaultRevealed,
  onRevealedChange,
  disabled,
  ...props
}: PasswordInputProps) {
  return (
    <Base.Root {...{ id, revealed, defaultRevealed, onRevealedChange, disabled }}>
      <Base.Group
        data-slot="password-input"
        {...props}
        className={mergeClassName(css.root, props.className)}
      />
    </Base.Root>
  )
}

export const PasswordInputControl = part(Base.Input, "password-input-control", css.control)
export const PasswordInputToggleIndicator = part(
  Base.ToggleIndicator,
  "password-input-toggle-indicator",
  css.toggleIndicator,
)

export function PasswordInputToggle({ children, ...props }: ComponentProps<typeof Base.Toggle>) {
  return (
    <Base.Toggle
      data-slot="password-input-toggle"
      {...props}
      className={mergeClassName(css.toggle, props.className)}
    >
      {children ?? (
        <>
          <PasswordInputToggleIndicator match="off">
            <Eye aria-hidden />
          </PasswordInputToggleIndicator>
          <PasswordInputToggleIndicator match="on">
            <EyeOff aria-hidden />
          </PasswordInputToggleIndicator>
        </>
      )}
    </Base.Toggle>
  )
}
