import type { Popover } from "@base-ui/react/popover"

type Positioner = Popover.Positioner.Props

/** 팝업의 위치. 나머지 속성은 팝업 요소에 전달된다. */
export interface PlacementProps {
  /** 트리거를 기준으로 팝업을 표시할 방향입니다. 공간이 부족하면 반대쪽에 표시합니다. */
  side?: Positioner["side"]
  /** 트리거와 팝업 사이의 간격(px)입니다. */
  sideOffset?: Positioner["sideOffset"]
  /** 트리거의 어느 쪽 모서리에 맞출지 정합니다. */
  align?: Positioner["align"]
  /** 정렬한 방향으로 더 옮길 거리(px)입니다. */
  alignOffset?: Positioner["alignOffset"]
  /** 트리거 대신 위치의 기준으로 삼을 요소입니다. */
  anchor?: Positioner["anchor"]
  /** 팝업과 화면 가장자리 사이에 남겨 둘 최소 간격(px)입니다. */
  collisionPadding?: Positioner["collisionPadding"]
  /** 팝업을 렌더링할 부모 요소입니다. 생략하면 body를 사용합니다. */
  container?: Popover.Portal.Props["container"]
}

/** 콘텐츠 부품이 받은 속성을 Portal, Positioner, Popup에 전달할 것으로 나눈다. */
export function splitPlacement<Props extends PlacementProps>({
  side,
  sideOffset = 8,
  align,
  alignOffset,
  anchor,
  collisionPadding = 8,
  container,
  ...popup
}: Props) {
  return {
    container,
    positioner: { side, sideOffset, align, alignOffset, anchor, collisionPadding },
    popup,
  }
}
