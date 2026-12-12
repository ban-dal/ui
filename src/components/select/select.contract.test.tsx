import { expect, test } from "vitest"
import { userEvent, page } from "vitest/browser"
import { render } from "vitest-browser-react"
import SelectExample from "../../examples/select"
import { Select, SelectContent, SelectTrigger, SelectItem, SelectValue } from "../../index"

test("Escape cancels keyboard exploration and restores the named trigger", async () => {
  const screen = await render(<SelectExample />)
  const trigger = screen.getByRole("combobox", { name: "진행 시간" })
  await trigger.click()
  await userEvent.keyboard("{ArrowDown}")
  const selected = page.getByRole("option", { name: "30분" })
  await expect.element(selected).toHaveAttribute("aria-selected", "true")
  await expect
    .element(selected.element().querySelector<HTMLElement>('[data-slot="select-item-indicator"]'))
    .toBeVisible()
  await expect
    .element(page.getByRole("option", { name: "45분" }))
    .toHaveAttribute("data-highlighted")
  await userEvent.keyboard("{Escape}")
  await expect.element(trigger).toHaveFocus()
  await expect.element(trigger).toHaveAttribute("aria-expanded", "false")
  await expect.element(trigger).toHaveTextContent("30분")
})

test("keyboard selection skips unavailable options and submits the controlled value", async () => {
  const screen = await render(
    <form aria-label="일정">
      <SelectExample />
    </form>,
  )
  const trigger = screen.getByRole("combobox")
  await userEvent.tab()
  await userEvent.keyboard("{Enter}")
  await expect
    .element(page.getByRole("option", { name: "60분 (마감)" }))
    .toHaveAttribute("aria-disabled", "true")
  await userEvent.keyboard("{ArrowDown}{ArrowDown}{Enter}")
  await expect.element(trigger).toHaveTextContent("90분")
  await expect.element(trigger).toHaveFocus()
  expect(new FormData(screen.getByRole("form").element() as HTMLFormElement).get("duration")).toBe(
    "90",
  )
})

test("uncontrolled select displays its placeholder and accepts a pointer choice", async () => {
  const screen = await render(
    <Select placeholder="선택">
      <SelectTrigger aria-label="지역">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="seoul">서울</SelectItem>
      </SelectContent>
    </Select>,
  )
  const trigger = screen.getByRole("combobox", { name: "지역" })
  await expect.element(trigger).toHaveTextContent("선택")
  await trigger.click()
  await page.getByRole("option", { name: "서울" }).click()
  await expect.element(trigger).toHaveTextContent("서울")
})

test("disabled trigger skips Tab", async () => {
  const screen = await render(
    <>
      <Select disabled>
        <SelectTrigger aria-label="지역">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="a">서울</SelectItem>
        </SelectContent>
      </Select>
      <button>다음</button>
    </>,
  )
  await userEvent.tab()
  await expect.element(screen.getByRole("button", { name: "다음" })).toHaveFocus()
})
