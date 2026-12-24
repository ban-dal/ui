import { NavigationMenu as Base } from "@base-ui/react/navigation-menu"
import { part } from "../shared/part"
import { splitPlacement, type PlacementProps } from "../shared/placement"
import { navigationMenuStyles as css } from "./styles"

export const NavigationMenu = part(Base.Root, "navigation-menu")
export const NavigationMenuList = part(Base.List, "navigation-menu-list", css.list)
export const NavigationMenuItem = part(Base.Item, "navigation-menu-item")
export const NavigationMenuTrigger = part(Base.Trigger, "navigation-menu-trigger", css.trigger)
export const NavigationMenuIcon = part(Base.Icon, "navigation-menu-icon")
export const NavigationMenuContent = part(Base.Content, "navigation-menu-content", css.content)
export const NavigationMenuLink = part(Base.Link, "navigation-menu-link", css.link)

/** 열린 항목의 NavigationMenuContent를 표시한다. NavigationMenu 안에 한 번 둔다. */
export function NavigationMenuViewport(props: PlacementProps) {
  const { container, positioner } = splitPlacement(props)
  return (
    <Base.Portal container={container}>
      <Base.Positioner data-slot="positioner" {...positioner} className={css.positioner}>
        <Base.Popup data-slot="navigation-menu-popup" className={css.popup}>
          <Base.Viewport data-slot="navigation-menu-viewport" className={css.viewport} />
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  )
}
