export type PaginationEntry = number | "ellipsis"

const span = (from: number, to: number) =>
  Array.from({ length: Math.max(0, to - from + 1) }, (_, index) => from + index)

/**
 * 표시할 쪽 번호를 정한다. 현재 쪽이 바뀌어도 버튼이 움직이지 않도록 전체 개수를 일정하게 유지하고,
 * 한 쪽만 건너뛰는 자리에는 줄임표 대신 그 번호를 넣는다.
 */
export function paginationRange(
  page: number,
  count: number,
  siblings = 1,
  boundaries = 1,
): PaginationEntry[] {
  const total = siblings * 2 + boundaries * 2 + 3
  if (count <= total) return span(1, count)
  const from = Math.max(
    Math.min(page - siblings, count - boundaries - siblings * 2 - 1),
    boundaries + 2,
  )
  const to = Math.min(from + siblings * 2, count - boundaries - 1)
  return [
    ...span(1, boundaries),
    from > boundaries + 2 ? "ellipsis" : boundaries + 1,
    ...span(from, to),
    to < count - boundaries - 1 ? "ellipsis" : count - boundaries,
    ...span(count - boundaries + 1, count),
  ]
}
