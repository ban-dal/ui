import type { ComponentPropsWithRef, ReactNode } from "react"

export interface TreeItem {
  /** 전체 트리에서 겹치지 않는 값입니다. */
  id: string
  /** 화면에 표시하고 글자로 찾을 때 쓰는 이름입니다. */
  label: string
  /** 이름 앞에 표시할 아이콘입니다. */
  icon?: ReactNode
  children?: TreeItem[]
  disabled?: boolean
}

export interface TreeItemState {
  expanded: boolean
  selected: boolean
  /** 맨 위는 1입니다. */
  level: number
}

export interface TreeProps extends Omit<
  ComponentPropsWithRef<"ul">,
  "children" | "onChange" | "defaultValue"
> {
  /** 표시할 항목입니다. children이 있는 항목은 펼치고 접을 수 있습니다. */
  items: TreeItem[]
  /** 앱에서 관리하는 선택한 항목의 id 목록입니다. */
  value?: string[]
  /** 처음 선택해 둘 항목의 id 목록입니다. */
  defaultValue?: string[]
  /** 선택한 항목의 id 목록을 받습니다. */
  onValueChange?: (value: string[]) => void
  /** 앱에서 관리하는 펼친 항목의 id 목록입니다. */
  expanded?: string[]
  /** 처음 펼쳐 둘 항목의 id 목록입니다. */
  defaultExpanded?: string[]
  /** 펼친 항목의 id 목록을 받습니다. */
  onExpandedChange?: (expanded: string[]) => void
  /** 여러 항목을 선택할 수 있게 합니다. */
  multiple?: boolean
  /** 항목의 이름 부분을 직접 그릴 때 사용합니다. */
  children?: (item: TreeItem, state: TreeItemState) => ReactNode
}
