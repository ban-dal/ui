import type { ComponentPropsWithRef } from "react"

export type TimelineStatus = "complete" | "current" | "upcoming"

export interface TimelineItemProps extends ComponentPropsWithRef<"li"> {
  /** 단계의 진행 상태입니다. current는 스크린 리더에 현재 단계로 전달합니다. */
  status?: TimelineStatus
}
