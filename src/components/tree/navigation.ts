import type { TreeItem } from "./types"

export interface Row {
  item: TreeItem
  level: number
  parent: string | null
}

/** 지금 화면에 보이는 항목을 위에서부터 나열한다. */
export function visibleRows(
  items: TreeItem[],
  expanded: ReadonlySet<string>,
  level = 1,
  parent: string | null = null,
): Row[] {
  return items.flatMap((item) => [
    { item, level, parent },
    ...(item.children && expanded.has(item.id)
      ? visibleRows(item.children, expanded, level + 1, item.id)
      : []),
  ])
}

/** 입력한 글자로 시작하는 다음 항목. 끝까지 없으면 처음부터 다시 찾는다. */
export function findByText(rows: Row[], from: number, text: string) {
  const query = text.toLocaleLowerCase()
  // 한 글자면 다음 항목부터, 이어서 입력하는 중이면 현재 항목부터 찾는다.
  const start = text.length > 1 ? from : from + 1
  return rows
    .map((_, offset) => rows[(start + offset) % rows.length])
    .find(({ item }) => !item.disabled && item.label.toLocaleLowerCase().startsWith(query))
}
