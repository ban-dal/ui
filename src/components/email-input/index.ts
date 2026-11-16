import type { ComponentType } from "react"
import type { ImplementationId } from "../implementations"
import { EmailInput as BaseUiEmailInput } from "./base-ui/email-input"
import type { EmailInputProps } from "./types"
import { EmailInput as UiSdkEmailInput } from "./ui-sdk/email-input"

export const emailInputImplementations: Record<ImplementationId, ComponentType<EmailInputProps>> = {
  "ui-sdk": UiSdkEmailInput,
  "base-ui": BaseUiEmailInput,
}

export { defaultEmailDomains, suggestEmails, type EmailSuggestion } from "./suggest"
export * from "./types"
