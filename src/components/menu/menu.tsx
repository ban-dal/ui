import { Menu as Base } from "@base-ui/react/menu"
import type { ComponentPropsWithRef } from "react"
import { mergeClassName } from "../shared/class-name"
import { part } from "../shared/part"
import { splitPlacement } from "../shared/placement"
import { menuStyles as css } from "./styles"
import type { MenuContentProps } from "./types"

export const Menu = Base.Root
export const MenuTrigger = part(Base.Trigger, "menu-trigger", css.trigger)
export const MenuItem = part(Base.Item, "menu-item", css.item)
export const MenuLinkItem = part(Base.LinkItem, "menu-item", css.item)
export const MenuCheckboxItem = part(Base.CheckboxItem, "menu-checkbox-item", css.checkboxItem)
export const MenuCheckboxItemIndicator = part(
  Base.CheckboxItemIndicator,
  "menu-item-indicator",
  css.itemIndicator,
  { children: null },
)
export const MenuRadioGroup = part(Base.RadioGroup, "menu-radio-group")
export const MenuRadioItem = part(Base.RadioItem, "menu-radio-item", css.radioItem)
export const MenuRadioItemIndicator = part(
  Base.RadioItemIndicator,
  "menu-item-indicator",
  css.itemIndicator,
  { children: null },
)
export const MenuGroup = part(Base.Group, "menu-group")
export const MenuGroupLabel = part(Base.GroupLabel, "menu-group-label", css.groupLabel)
export const MenuSeparator = part(Base.Separator, "menu-separator", css.separator)
export const MenuArrow = part(Base.Arrow, "menu-arrow")
export const MenuSub = Base.SubmenuRoot
export const MenuSubTrigger = part(Base.SubmenuTrigger, "menu-sub-trigger", css.subTrigger)

/** Menu를 감싸면 MenuInput에 입력한 글자로 MenuList의 항목을 좁힌다. */
export const MenuFilterProvider = Base.FilterProvider
export const MenuInput = part(Base.Input, "menu-input", css.input)
export const MenuClear = part(Base.Clear, "menu-clear")
export const MenuEmpty = part(Base.Empty, "menu-empty", css.empty)
export const MenuList = part(Base.List, "menu-list", css.list)

export function MenuShortcut(props: ComponentPropsWithRef<"kbd">) {
  return (
    <kbd
      data-slot="menu-shortcut"
      {...props}
      className={mergeClassName(css.shortcut, props.className)}
    />
  )
}

export function MenuContent(props: MenuContentProps) {
  const { container, positioner, popup } = splitPlacement({ align: "start", ...props })
  return (
    <Base.Portal container={container}>
      <Base.Positioner data-slot="positioner" {...positioner} className={css.positioner}>
        <Base.Popup
          data-slot="menu-content"
          {...popup}
          className={mergeClassName(css.content, popup.className)}
        />
      </Base.Positioner>
    </Base.Portal>
  )
}

export function MenuSubContent(props: MenuContentProps) {
  return <MenuContent sideOffset={4} alignOffset={-5} {...props} />
}
