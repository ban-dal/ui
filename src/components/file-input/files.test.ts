import { describe, expect, it } from "vitest"
import { acceptsFile, addFiles } from "./files"

const file = (name: string, type: string, size = 1) =>
  new File(["x".repeat(size)], name, { type, lastModified: 1 })

describe("acceptsFile", () => {
  // 필수 7/10 (빈도 3 + 치명도 4): 실패하면 허용하지 않은 형식이 첨부되거나 올바른 파일이 거부된다.
  it("accept에 맞는 확장자와 MIME 형식만 true를 반환한다", () => {
    expect(acceptsFile(file("a.PDF", ""), ".pdf,image/*")).toBe(true)
    expect(acceptsFile(file("a.png", "image/png"), ".pdf,image/*")).toBe(true)
    expect(acceptsFile(file("a.txt", "text/plain"), ".pdf,image/*")).toBe(false)
    expect(acceptsFile(file("a.txt", "text/plain"))).toBe(true)
  })
})

describe("addFiles", () => {
  // 필수 8/10 (빈도 3 + 치명도 5): 실패하면 거부된 파일 때문에 이미 첨부한 파일이 사라진다.
  it("하나만 받을 때 새 파일이 거부되면 기존 파일을 유지한다", () => {
    const current = [file("a.png", "image/png")]
    const rules = { accept: "image/*", maxFiles: 1 }
    expect(addFiles(current, [file("b.txt", "text/plain")], rules).files).toEqual(current)
    expect(addFiles(current, [file("b.png", "image/png")], rules).files[0].name).toBe("b.png")
  })

  // 필수 7/10 (빈도 3 + 치명도 4): 실패하면 제한을 넘긴 파일이 알림 없이 첨부되거나 빠진다.
  it("개수와 크기 제한을 넘긴 파일은 이유와 함께 거부한다", () => {
    const { files, rejected } = addFiles(
      [],
      [file("a", "", 1), file("b", "", 9), file("c", ""), file("d", "")],
      { maxFiles: 2, maxSize: 5 },
    )
    expect(files.map((item) => item.name)).toEqual(["a", "c"])
    expect(rejected.map((item) => item.reason)).toEqual(["size", "count"])
  })
})
