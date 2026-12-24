import type { Autocomplete as Base } from "@base-ui/react/autocomplete"
import type { ComponentProps } from "react"
import type { PlacementProps } from "../shared/placement"

export interface AutocompleteContentProps
  extends PlacementProps, ComponentProps<typeof Base.Popup> {}
