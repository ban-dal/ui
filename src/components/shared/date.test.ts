import { describe, expect, it } from "vitest"
import { addDays, addMonths, isISODate, monthWeeks } from "./date"

describe("date", () => {
  // 필수 7/10 (빈도 3 + 치명도 4): 실패하면 말일에서 달을 옮길 때 한 달을 건너뛰어 다른 날짜가 선택된다.
  it("addMonths(2028-01-31, 1)은 윤년 2월 말일을 반환한다", () => {
    expect(addMonths("2028-01-31", 1)).toBe("2028-02-29")
    expect(addMonths("2026-01-15", -1)).toBe("2025-12-15")
  })

  // 필수 8/10 (빈도 4 + 치명도 4): 실패하면 서머타임이나 연말에 하루 어긋난 날짜가 저장된다.
  it("addDays(2026-12-31, 1)은 다음 해 첫날을 반환한다", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01")
    expect(addDays("2026-03-08", 1)).toBe("2026-03-09")
  })

  // 필수 7/10 (빈도 3 + 치명도 4): 실패하면 존재하지 않는 날짜가 폼으로 제출된다.
  it("존재하지 않는 날짜는 false를 반환한다", () => {
    expect(isISODate("2026-02-29")).toBe(false)
    expect(isISODate("2028-02-29")).toBe(true)
  })

  // 필수 8/10 (빈도 4 + 치명도 4): 실패하면 요일과 날짜가 어긋나 다른 요일을 고르게 된다.
  it("일요일로 시작하는 2026년 12월은 11월 29일부터 6주를 반환한다", () => {
    const weeks = monthWeeks("2026-12-16", 0, true)
    expect(weeks).toHaveLength(6)
    expect(weeks[0][0]).toBe("2026-11-29")
    expect(weeks[5][6]).toBe("2027-01-09")
  })
})
