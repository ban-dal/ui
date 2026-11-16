import type { ComponentType } from "react"
import type { ImplementationId } from "../implementations"
import { Combobox as BaseUiCombobox } from "./base-ui/combobox"
import type { ComboboxProps } from "./types"
import { Combobox as UiSdkCombobox } from "./ui-sdk/combobox"

export const comboboxImplementations: Record<ImplementationId, ComponentType<ComboboxProps>> = {
  "ui-sdk": UiSdkCombobox,
  "base-ui": BaseUiCombobox,
}

export * from "./types"
