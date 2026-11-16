import type { ComponentType } from "react"
import { Button as BaseUiButton } from "./base-ui/button"
import type { ButtonProps } from "./types"
import { Button as UiSdkButton } from "./ui-sdk/button"
import type { ImplementationId } from "../implementations"

export const buttonImplementations: Record<ImplementationId, ComponentType<ButtonProps>> = {
  "ui-sdk": UiSdkButton,
  "base-ui": BaseUiButton,
}

export * from "./types"
