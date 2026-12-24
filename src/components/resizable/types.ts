import type { ComponentPropsWithRef, ReactNode } from "react"

export interface ResizableProps extends Omit<ComponentPropsWithRef<"div">, "ref"> {
  /** 패널을 나란히 놓을 방향입니다. */
  orientation?: "horizontal" | "vertical"
  /** 앱에서 관리하는 패널별 크기(%)입니다. 합은 100이어야 합니다. */
  sizes?: number[]
  /** 크기를 조절하는 동안 새 크기 목록을 받습니다. 저장해 두면 다음에 복원할 수 있습니다. */
  onSizesChange?: (sizes: number[]) => void
  /** ResizablePanel과 ResizableHandle을 번갈아 직접 넣습니다. */
  children: ReactNode
}

export interface ResizablePanelProps extends ComponentPropsWithRef<"div"> {
  /** 처음 크기(%)입니다. 생략하면 남은 공간을 고르게 나눕니다. */
  defaultSize?: number
  /** 줄일 수 있는 최소 크기(%)입니다. */
  minSize?: number
  /** 늘릴 수 있는 최대 크기(%)입니다. */
  maxSize?: number
  /** 최소 크기보다 더 줄이면 접히게 합니다. 구분선에서 Enter를 눌러도 접습니다. */
  collapsible?: boolean
}
