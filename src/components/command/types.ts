import type { ReactNode } from "react"

export interface CommandGroupItems<Item> {
  /** 그룹의 제목입니다. */
  label: string
  items: readonly Item[]
}

export interface CommandProps<Item> {
  /** 찾을 명령 목록입니다. 제목으로 묶으려면 { label, items }의 배열을 전달합니다. */
  items: readonly Item[] | readonly CommandGroupItems<Item>[]
  /** 명령에서 검색에 쓸 글자를 꺼냅니다. 문자열 목록이면 생략할 수 있습니다. */
  itemToString?: (item: Item) => string
  /** 검색어와 맞는지 직접 판단할 때 사용합니다. 기본값은 한글 초성과 입력 중인 글자도 찾습니다. */
  filter?: (item: Item, query: string) => boolean
  /** 방향키가 마지막 항목 다음에 첫 항목으로 돌아가게 합니다. */
  loop?: boolean
  /** 검색창과 목록을 구성하는 부품입니다. */
  children: ReactNode
  className?: string
}
