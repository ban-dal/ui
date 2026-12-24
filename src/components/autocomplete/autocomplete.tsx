import { Autocomplete as Base } from "@base-ui/react/autocomplete"
import { mergeClassName } from "../shared/class-name"
import { part } from "../shared/part"
import { resettable } from "../shared/resettable"
import { splitPlacement } from "../shared/placement"
import { autocompleteStyles as css } from "./styles"
import type { AutocompleteContentProps } from "./types"

export const Autocomplete = resettable(Base.Root, { empty: () => "", refProp: "inputRef" })
export const AutocompleteInput = part(Base.Input, "autocomplete-input")
export const AutocompleteTrigger = part(Base.Trigger, "autocomplete-trigger")
export const AutocompleteClear = part(Base.Clear, "autocomplete-clear")
export const AutocompleteList = part(Base.List, "autocomplete-list")
export const AutocompleteItem = part(Base.Item, "autocomplete-item", css.item)
export const AutocompleteCollection = Base.Collection
export const AutocompleteGroup = part(Base.Group, "autocomplete-group")
export const AutocompleteGroupLabel = part(
  Base.GroupLabel,
  "autocomplete-group-label",
  css.groupLabel,
)
export const AutocompleteSeparator = part(Base.Separator, "autocomplete-separator", css.separator)
export const AutocompleteEmpty = part(Base.Empty, "autocomplete-empty", css.empty)
export const AutocompleteStatus = part(Base.Status, "autocomplete-status")

export function AutocompleteContent(props: AutocompleteContentProps) {
  const { container, positioner, popup } = splitPlacement(props)
  return (
    <Base.Portal container={container}>
      <Base.Positioner data-slot="positioner" {...positioner} className={css.positioner}>
        <Base.Popup
          data-slot="autocomplete-content"
          {...popup}
          className={mergeClassName(css.content, popup.className)}
        />
      </Base.Positioner>
    </Base.Portal>
  )
}
