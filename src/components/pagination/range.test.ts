import { describe, expect, it } from "vitest"
import { paginationRange } from "./range"

describe("paginationRange", () => {
  // 필수 7/10 (빈도 3 + 치명도 4): 실패하면 일부 쪽 번호가 빠져 그 쪽의 내용을 찾을 수 없다.
  it("쪽이 적으면 모든 번호를 반환한다", () => {
    expect(paginationRange(1, 7)).toEqual([1, 2, 3, 4, 5, 6, 7])
    expect(paginationRange(1, 0)).toEqual([])
  })

  // 필수 7/10 (빈도 3 + 치명도 4): 실패하면 현재 쪽 번호가 목록에 없거나 버튼 위치가 흔들려 다른 쪽으로 이동한다.
  it("현재 쪽이 어디든 현재 번호를 포함한 7개 항목을 반환한다", () => {
    for (let page = 1; page <= 20; page++) {
      const range = paginationRange(page, 20)
      expect(range).toHaveLength(7)
      expect(range).toContain(page)
      expect(range.at(-1)).toBe(20)
    }
    expect(paginationRange(1, 20)).toEqual([1, 2, 3, 4, 5, "ellipsis", 20])
    expect(paginationRange(10, 20)).toEqual([1, "ellipsis", 9, 10, 11, "ellipsis", 20])
    expect(paginationRange(20, 20)).toEqual([1, "ellipsis", 16, 17, 18, 19, 20])
  })
})
