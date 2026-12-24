import { expect, it } from "vitest"
import { userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import { FileInput, FileInputList, FileInputTrigger } from "../../index"

const file = (name: string) => new File(["내용"], name)
const submitted = (screen: { container: Element }) =>
  new FormData(screen.container.querySelector("form")!)
    .getAll("docs")
    .map((value) => (value as File).name)
    .filter(Boolean)
const Example = () => (
  <form>
    <FileInput name="docs" accept=".pdf">
      <FileInputTrigger>파일 선택</FileInputTrigger>
      <FileInputList />
    </FileInput>
    <button type="reset">초기화</button>
  </form>
)

// 필수 8/10 (빈도 3 + 치명도 5): 실패하면 먼저 고른 파일이 사라지거나 지운 파일이 서버로 올라간다.
it("나눠서 고르고 하나를 지운 파일은 화면의 목록과 똑같이 제출한다", async () => {
  const screen = await render(<Example />)
  const input = screen.container.querySelector<HTMLInputElement>('input[type="file"]')!
  await userEvent.upload(input, file("a.pdf"))
  await expect.poll(() => submitted(screen)).toEqual(["a.pdf"])
  await userEvent.upload(input, [file("b.pdf"), file("c.pdf")])
  await expect.poll(() => submitted(screen)).toEqual(["a.pdf", "b.pdf", "c.pdf"])
  await screen.getByRole("button", { name: "b.pdf 삭제" }).click()
  await expect.poll(() => submitted(screen)).toEqual(["a.pdf", "c.pdf"])
  await expect.element(screen.getByRole("button", { name: "c.pdf 삭제" })).toHaveFocus()
})

// 필수 6/10 (빈도 2 + 치명도 4): 실패하면 초기화한 폼의 목록과 실제로 제출되는 파일이 달라진다.
it("폼을 초기화하면 목록과 제출할 파일을 함께 비운다", async () => {
  const screen = await render(<Example />)
  await userEvent.upload(
    screen.container.querySelector<HTMLInputElement>('input[type="file"]')!,
    file("a.pdf"),
  )
  await expect.element(screen.getByText("a.pdf")).toBeInTheDocument()
  await screen.getByRole("button", { name: "초기화" }).click()
  await expect.element(screen.getByText("a.pdf")).not.toBeInTheDocument()
  expect(submitted(screen)).toEqual([])
})
