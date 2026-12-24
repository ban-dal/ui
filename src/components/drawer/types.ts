import type { Drawer } from "@base-ui/react/drawer"
import type { ComponentProps } from "react"

export type DrawerSide = "top" | "bottom" | "left" | "right"

export interface DrawerProps extends Omit<Drawer.Root.Props, "swipeDirection"> {
  /** 패널이 나오는 가장자리입니다. 같은 방향으로 밀면 닫힙니다. */
  side?: DrawerSide
}

export interface DrawerBackdropProps extends ComponentProps<typeof Drawer.Backdrop> {
  /** 배경을 렌더링할 부모 요소입니다. DrawerContent와 같은 요소를 지정하며 생략하면 body를 사용합니다. */
  container?: Drawer.Portal.Props["container"]
}

export interface DrawerContentProps extends ComponentProps<typeof Drawer.Popup> {
  /** 패널을 렌더링할 부모 요소입니다. 생략하면 body를 사용합니다. */
  container?: Drawer.Portal.Props["container"]
}
