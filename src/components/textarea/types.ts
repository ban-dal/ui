import type { ComponentPropsWithRef } from "react"

export interface TextareaProps extends Omit<
  ComponentPropsWithRef<"textarea">,
  "value" | "defaultValue"
> {
  /** 앱에서 관리하는 현재 값입니다. */
  value?: string
  /** 처음 렌더링할 때 사용하는 초기값입니다. */
  defaultValue?: string
  /** 새 값을 첫 번째 인자로 받습니다. */
  onValueChange?: (value: string) => void
  /** 처음에 표시할 줄 수입니다. */
  rows?: number
  /** 내용에 맞춰 높이를 늘립니다. */
  autoResize?: boolean
  /** 오류 상태를 표시합니다. aria-describedby로 안내를 연결하세요. */
  invalid?: boolean
}
