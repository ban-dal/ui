import { describe, expect, it } from "vitest"
import { parseHex, toHex } from "./color"

describe("color", () => {
  // 필수 9/10 (빈도 5 + 치명도 4): 실패하면 고른 색과 다른 색이 저장된다.
  it("16진수 색을 읽고 다시 쓰면 같은 값을 반환한다", () => {
    for (const hex of ["#000000", "#ffffff", "#ff0000", "#2855bf", "#12ab9f", "#fedcba80"])
      expect(toHex(parseHex(hex)!)).toBe(hex)
  })

  // 필수 6/10 (빈도 2 + 치명도 4): 실패하면 줄여 쓴 색을 붙여 넣었을 때 엉뚱한 색이 저장된다.
  it("줄여 쓴 색은 여섯 자리로 펼치고 잘못된 색은 null을 반환한다", () => {
    expect(toHex(parseHex("f0a")!)).toBe("#ff00aa")
    expect(parseHex("#12")).toBeNull()
    expect(parseHex("red")).toBeNull()
  })
})
