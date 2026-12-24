import type { ComponentPropsWithRef } from "react"

export interface TokenInputProps extends Omit<
  ComponentPropsWithRef<"input">,
  "value" | "defaultValue" | "onChange" | "size" | "type" | "ref"
> {
  /** 앱에서 관리하는 현재 항목입니다. */
  value?: string[]
  /** 처음 넣어 둘 항목입니다. */
  defaultValue?: string[]
  /** 추가하거나 삭제한 뒤의 전체 항목을 받습니다. */
  onValueChange?: (value: string[]) => void
  /** 넣을 수 없는 글자이면 false를 반환합니다. 입력한 글자는 고칠 수 있게 남깁니다. */
  validate?: (token: string) => boolean
  /** 넣을 수 있는 최대 개수입니다. */
  maxTokens?: number
  /** 삭제 버튼의 접근 가능한 이름을 만듭니다. */
  getRemoveLabel?: (token: string) => string
  /** 폼에 값을 제출할 때 쓰는 키입니다. 항목마다 같은 이름으로 제출합니다. */
  name?: string
  /** 사용자 조작을 막습니다. */
  disabled?: boolean
  /** 편집을 막고 내용을 확인할 수 있게 합니다. */
  readOnly?: boolean
}
