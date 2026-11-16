import { describe, expect, test } from "vitest"
import { suggestEmails } from "./suggest"

const domains = ["naver.com", "nate.com", "gmail.com"]
const values = (text: string) => suggestEmails(text, domains).map((suggestion) => suggestion.value)

describe("suggestEmails", () => {
  test("suggests every domain once the @ is typed, and nothing before it", () => {
    expect(values("kim")).toEqual([])
    expect(values("kim@")).toEqual(["kim@naver.com", "kim@nate.com", "kim@gmail.com"])
  })

  test("narrows by the start of the typed domain, ignoring case", () => {
    expect(values("kim@na")).toEqual(["kim@naver.com", "kim@nate.com"])
    expect(values("Kim@NAV")).toEqual(["Kim@naver.com"])
  })

  test("suggests nothing for a domain outside the list, so it stays as typed", () => {
    expect(values("kim@company.co.kr")).toEqual([])
  })

  test("suggests nothing once the address is complete, or before there is a local part", () => {
    expect(values("kim@naver.com")).toEqual([])
    expect(values("")).toEqual([])
    expect(values("@na")).toEqual([])
    expect(values("kim@na@")).toEqual([])
  })
})
