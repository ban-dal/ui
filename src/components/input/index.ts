import type { ComponentType } from "react"
import type { ImplementationId } from "../implementations"
import { Input as BaseUiInput } from "./base-ui/input"
import type { InputProps } from "./types"
import { Input as UiSdkInput } from "./ui-sdk/input"

export const inputImplementations: Record<ImplementationId, ComponentType<InputProps>> = {
  "ui-sdk": UiSdkInput,
  "base-ui": BaseUiInput,
}

export * from "./types"
