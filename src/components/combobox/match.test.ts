import { describe, expect, test } from "vitest"
import { labelMatches, matchLabel } from "./match"

describe("matchLabel", () => {
  test("Hangul initial consonants match consecutive syllables, ignoring spaces", () => {
    expect(matchLabel("서울특별시", "ㅅㅇ")).toEqual({ start: 0, end: 2 })
    expect(matchLabel("부산광역시", "ㄱㅇ")).toEqual({ start: 2, end: 4 })
    expect(matchLabel("서울 역", "ㅅㅇㅇ")).toEqual({ start: 0, end: 4 })
    expect(matchLabel("서울특별시", "ㅂㅅ")).toEqual({ start: 3, end: 5 })
    expect(matchLabel("서울특별시", "ㅅㅂ")).toBeNull()
  })

  test("a syllable still being typed keeps matching", () => {
    // "간" is on its way to "가나"; "서ㅇ" is on its way to "서울".
    expect(matchLabel("가나다", "간")).toEqual({ start: 0, end: 2 })
    expect(matchLabel("서울특별시", "서ㅇ")).toEqual({ start: 0, end: 2 })
    expect(matchLabel("닭갈비", "달")).toEqual({ start: 0, end: 1 })
    expect(matchLabel("대한민국", "한민")).toEqual({ start: 1, end: 3 })
  })

  test("Latin text matches case-insensitively, also inside mixed labels", () => {
    expect(matchLabel("Next.js", "NEXT")).toEqual({ start: 0, end: 4 })
    expect(matchLabel("Next.js", "js")).toEqual({ start: 5, end: 7 })
    expect(matchLabel("Apple 사과", "ㅅㄱ")).toEqual({ start: 6, end: 8 })
    expect(matchLabel("Apple 사과", "e 사")).toEqual({ start: 4, end: 7 })
  })

  test("a blank query keeps every label but marks nothing", () => {
    expect(matchLabel("서울특별시", "  ")).toBeNull()
    expect(labelMatches("서울특별시", "  ")).toBe(true)
    expect(labelMatches("서울특별시", "부산")).toBe(false)
  })
})
