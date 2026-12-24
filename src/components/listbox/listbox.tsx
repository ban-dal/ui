import { ListboxPreview as Base } from "@base-ui/react/listbox"
import type { ComponentProps } from "react"
import { part } from "../shared/part"
import { listboxStyles as css } from "./styles"
import type { ListboxProps } from "./types"

/** 앱의 상태만 관리하며 폼에 값을 제출하지 않는다. 폼에서는 Select를 쓴다. */
export function Listbox<Value, Multiple extends boolean | "opt-in" | undefined = false>(
  props: ListboxProps<Value, Multiple>,
) {
  return <Base.Root {...(props as ComponentProps<typeof Base.Root>)} />
}
export const ListboxLabel = part(Base.Label, "listbox-label", css.label)
export const ListboxList = part(Base.List, "listbox-list", css.list)
export const ListboxItem = part(Base.Item, "listbox-item", css.item)
export const ListboxItemIndicator = part(
  Base.ItemIndicator,
  "listbox-item-indicator",
  css.itemIndicator,
  { children: null },
)
export const ListboxGroup = part(Base.Group, "listbox-group")
export const ListboxGroupLabel = part(Base.GroupLabel, "listbox-group-label", css.groupLabel)
