import { Autocomplete as Base } from "@base-ui/react/autocomplete"
import {
  createContext,
  use,
  useState,
  type ComponentProps,
  type ComponentPropsWithRef,
} from "react"
import { labelMatches } from "../combobox/match"
import { mergeClassName } from "../shared/class-name"
import { part } from "../shared/part"
import { commandStyles as css } from "./styles"
import type { CommandProps } from "./types"

const SetQueryContext = createContext<(query: string) => void>(() => {})

/** 검색창과 목록이 항상 펼쳐진 명령 모음. 대화상자에 넣으면 명령 팔레트가 된다. */
export function Command<Item>({
  items,
  itemToString = String,
  filter = (item, query) => labelMatches(itemToString(item), query),
  loop = true,
  className,
  children,
}: CommandProps<Item>) {
  const [query, setQuery] = useState("")
  return (
    <Base.Root
      inline
      open
      autoHighlight="always"
      keepHighlight
      loopFocus={loop}
      items={items as readonly Item[]}
      itemToStringValue={itemToString}
      filter={(item: Item) => filter(item, query)}
      value={query}
      // 명령을 실행한 뒤에는 다음 검색을 위해 비운다.
      onValueChange={(next, details) => setQuery(details.reason === "item-press" ? "" : next)}
    >
      <SetQueryContext value={setQuery}>
        <div data-slot="command" className={mergeClassName(css.root, className)}>
          {children}
        </div>
      </SetQueryContext>
    </Base.Root>
  )
}

export function CommandInput(props: ComponentProps<typeof Base.Input>) {
  const setQuery = use(SetQueryContext)
  return (
    <div
      data-slot="command-search"
      // Base UI는 한글 조합이 끝난 뒤에 검색어를 바꾸므로 조합 중인 글자는 직접 읽는다.
      onInput={(event) => setQuery((event.target as HTMLInputElement).value)}
    >
      <Base.Input
        data-slot="command-input"
        {...props}
        className={mergeClassName(css.input, props.className)}
      />
    </div>
  )
}

export const CommandList = part(Base.List, "command-list", css.list)
export const CommandItem = part(Base.Item, "command-item", css.item)
export const CommandGroup = part(Base.Group, "command-group")
export const CommandGroupLabel = part(Base.GroupLabel, "command-group-label", css.groupLabel)
export const CommandCollection = Base.Collection
export const CommandEmpty = part(Base.Empty, "command-empty", css.empty)
export const CommandStatus = part(Base.Status, "command-status")
export const CommandSeparator = part(Base.Separator, "command-separator", css.separator)

export function CommandShortcut(props: ComponentPropsWithRef<"kbd">) {
  return (
    <kbd
      data-slot="command-shortcut"
      {...props}
      className={mergeClassName(css.shortcut, props.className)}
    />
  )
}
