import type { PasswordFieldPreview as Base } from "@base-ui/react/password-field"
import type { ComponentProps } from "react"

export type PasswordInputProps = Omit<Base.Root.Props, "children"> &
  ComponentProps<typeof Base.Group>
