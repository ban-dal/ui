import type { ComponentPropsWithRef, ReactNode } from "react"

export interface RatingProps extends Omit<
  ComponentPropsWithRef<"div">,
  "onChange" | "defaultValue" | "children"
> {
  /** 앱에서 관리하는 현재 점수입니다. 선택하지 않은 상태는 null입니다. */
  value?: number | null
  /** 처음 선택해 둘 점수입니다. */
  defaultValue?: number | null
  /** 새 점수를 첫 번째 인자로 받습니다. */
  onValueChange?: (value: number) => void
  /** 가장 높은 점수입니다. */
  max?: number
  /** 점수마다 스크린 리더가 읽을 이름을 만듭니다. */
  getItemLabel?: (value: number) => string
  /** 폼에 값을 제출할 때 쓰는 키입니다. */
  name?: string
  /** 폼 제출에 필요한 입력으로 지정합니다. */
  required?: boolean
  /** 사용자 조작을 막습니다. */
  disabled?: boolean
  /** 점수를 바꾸지 못하게 하고 내용을 확인할 수 있게 합니다. */
  readOnly?: boolean
  /** 점수마다 반복할 RatingItem입니다. 생략하면 별 아이콘을 사용합니다. */
  children?: ReactNode
}
