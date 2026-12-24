import type { ComponentPropsWithRef } from "react"

export interface CarouselProps extends ComponentPropsWithRef<"section"> {
  /** 앱에서 관리하는 현재 슬라이드의 순서입니다. 0부터 시작합니다. */
  index?: number
  /** 처음 표시할 슬라이드의 순서입니다. */
  defaultIndex?: number
  /** 스크롤이나 버튼으로 슬라이드가 바뀌면 새 순서를 받습니다. */
  onIndexChange?: (index: number) => void
}

export interface CarouselIndicatorGroupProps extends ComponentPropsWithRef<"div"> {
  /** 점마다 스크린 리더가 읽을 이름을 만듭니다. */
  getLabel?: (index: number) => string
}
