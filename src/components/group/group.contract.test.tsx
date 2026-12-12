import { expect, test } from "vitest"
import { userEvent, page } from "vitest/browser"
import { render } from "vitest-browser-react"
import GroupExample from "../../examples/group"
import { Group, Input } from "../../index"

test("grouped controls keep independent values and keyboard order", async () => {
  const screen = await render(
    <form aria-label="예약">
      <GroupExample />
    </form>,
  )
  const code = screen.getByRole("combobox", { name: "국가 번호" })
  await code.click()
  await page.getByRole("option", { name: "+81" }).click()
  await expect.element(code).toHaveFocus()
  await userEvent.tab()
  await expect.element(screen.getByRole("textbox", { name: "전화번호" })).toHaveFocus()
  await userEvent.keyboard("1234")
  const form = screen.getByRole("form").element() as HTMLFormElement
  expect(Object.fromEntries(new FormData(form))).toEqual({
    country: "+81",
    phone: "1234",
    amount: "30",
    unit: "minute",
  })
  await screen.getByRole("button", { name: "지우기" }).click()
  await expect.element(screen.getByRole("textbox", { name: "검색어" })).toHaveValue("")
})

test("a vertical group stacks fields and preserves disabled and invalid states", async () => {
  const screen = await render(
    <Group aria-label="주소" orientation="vertical">
      <Input aria-label="기본 주소" disabled />
      <Input aria-label="상세 주소" invalid />
    </Group>,
  )
  const first = screen.getByRole("textbox", { name: "기본 주소" })
  const last = screen.getByRole("textbox", { name: "상세 주소" })
  await expect.element(first).toBeDisabled()
  await expect.element(last).toHaveAttribute("aria-invalid", "true")
  expect(last.element().getBoundingClientRect().top).toBeGreaterThanOrEqual(
    first.element().getBoundingClientRect().bottom,
  )
})
