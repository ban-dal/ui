import { expect, it } from "vitest"
import { cdp, userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import { Field, FieldLabel, TokenInput } from "../../index"

const values = (screen: { container: Element }) =>
  new FormData(screen.container.querySelector("form")!).getAll("tags")

// 필수 8/10 (빈도 4 + 치명도 4): 실패하면 태그가 빠지거나 Enter를 누르는 순간 폼이 제출된다.
it("Enter와 쉼표로 추가한 값은 폼에 하나씩 제출하고 중복은 넣지 않는다", async () => {
  let submitted = 0
  const screen = await render(
    <form
      onSubmit={(event) => {
        event.preventDefault()
        submitted++
      }}
    >
      <Field>
        <FieldLabel>태그</FieldLabel>
        <TokenInput name="tags" />
      </Field>
    </form>,
  )
  await screen.getByRole("textbox", { name: "태그" }).click()
  await userEvent.keyboard("design{Enter}review,design{Enter}")
  expect(values(screen)).toEqual(["design", "review"])
  expect(submitted).toBe(0)
})

// 필수 9/10 (빈도 5 + 치명도 4): 실패하면 한글 태그의 마지막 글자가 따로 떨어진 태그로 저장된다.
it("한글을 조합하는 중의 Enter는 값을 추가하지 않는다", async () => {
  const screen = await render(
    <form>
      <TokenInput name="tags" aria-label="태그" />
    </form>,
  )
  await screen.getByRole("textbox", { name: "태그" }).click()
  const session = cdp() as unknown as {
    send: (method: string, params: object) => Promise<unknown>
  }
  await session.send("Input.imeSetComposition", { text: "디", selectionStart: 1, selectionEnd: 1 })
  screen
    .getByRole("textbox", { name: "태그" })
    .element()
    .dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", isComposing: true, bubbles: true }))
  expect(values(screen)).toEqual([])
  await session.send("Input.insertText", { text: "디" })
  await userEvent.keyboard("{Enter}")
  await expect.poll(() => values(screen)).toEqual(["디"])
})

// 필수 7/10 (빈도 3 + 치명도 4): 실패하면 형식이 틀린 이메일이 저장되거나 입력한 글자가 말없이 사라진다.
it("검증에 실패한 값은 추가하지 않고 입력창에 남긴다", async () => {
  const screen = await render(
    <form>
      <TokenInput name="tags" aria-label="이메일" validate={(email) => email.includes("@")} />
    </form>,
  )
  const input = screen.getByRole("textbox", { name: "이메일" })
  await input.click()
  await userEvent.keyboard("a@b.c{Enter}wrong{Enter}")
  expect(values(screen)).toEqual(["a@b.c"])
  await expect.element(input).toHaveValue("wrong")
  await expect.element(input).toHaveAttribute("aria-invalid", "true")
})

// 필수 6/10 (빈도 3 + 치명도 3): 실패하면 항목을 넣어도 폼을 제출할 수 없다.
it("required는 항목이 있으면 통과하고 하나도 없으면 막는다", async () => {
  const screen = await render(
    <form>
      <TokenInput aria-label="태그" required defaultValue={["a"]} />
    </form>,
  )
  const form = screen.container.querySelector("form")!
  expect(form.checkValidity()).toBe(true)
  await screen.getByRole("button", { name: "a 삭제" }).click()
  await expect.poll(() => form.checkValidity()).toBe(false)
})
