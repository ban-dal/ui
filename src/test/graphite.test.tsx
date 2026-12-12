import { expect, test } from "vitest"
import { render } from "vitest-browser-react"
import { userEvent } from "vitest/browser"
import { createAgent } from "@ui-sdk/react/agent"
import { Switch, SwitchThumb, DateField, RichTextEditor } from "../index"
import SelectExample from "../examples/select"
import DialogExample from "../examples/dialog"
import ToastExample from "../examples/toast"
import InputExample from "../examples/input"
import PopoverExample from "../examples/popover"

test("Toast announces a result without taking focus", async () => {
  const screen = await render(<ToastExample />)
  const trigger = screen.getByRole("button", { name: "알림 표시" })
  await trigger.click()
  await expect.element(screen.getByText("일정을 저장했습니다.")).toBeVisible()
  await expect.element(trigger).toHaveFocus()
})

test("Input exposes its error until corrected", async () => {
  const screen = await render(<InputExample />)
  const field = screen.getByRole("textbox", { name: "일정 이름" })
  await field.fill("A")
  await screen.getByRole("button", { name: "확인" }).click()
  await expect.element(field).toHaveFocus()
  await expect.element(field).toHaveAttribute("aria-invalid", "true")
  await expect.element(field).toHaveAccessibleDescription("일정 이름을 2자 이상 입력해 주세요.")
  await field.fill("AB")
  await expect.element(field).not.toHaveAttribute("aria-invalid", "true")
})

test("Popover opens and closes from the keyboard", async () => {
  const screen = await render(<PopoverExample />)
  const trigger = screen.getByRole("button", { name: "참여자 보기" })
  await userEvent.tab()
  await userEvent.keyboard("{Enter}")
  await expect.element(trigger).toHaveAttribute("aria-expanded", "true")
  await userEvent.keyboard("{Escape}")
  await expect.element(trigger).toHaveFocus()
})
test("Switch exposes its name to agents and changes on Space", async () => {
  const agent = createAgent()
  const screen = await render(
    <Switch aria-label="알림">
      <SwitchThumb />
    </Switch>,
  )
  const control = screen.getByRole("switch", { name: "알림" })
  await expect.element(control).toBeInTheDocument()
  expect(agent.snapshot().some((x) => x.label === "알림")).toBe(true)
  await userEvent.tab()
  await userEvent.keyboard(" ")
  await expect.element(control).toHaveAttribute("aria-checked", "true")
})
test("Select returns focus on Escape", async () => {
  const screen = await render(<SelectExample />)
  const trigger = screen.getByRole("combobox")
  await trigger.click()
  await expect.element(trigger).toHaveAttribute("aria-expanded", "true")
  await userEvent.keyboard("{Escape}")
  await expect.element(trigger).toHaveFocus()
})
test("Dialog restores focus on dismissal", async () => {
  const screen = await render(<DialogExample />)
  const trigger = screen.getByRole("button", { name: "일정 보기" })
  await trigger.click()
  await expect.element(screen.getByRole("dialog")).toBeVisible()
  await userEvent.keyboard("{Escape}")
  await expect.element(trigger).toHaveFocus()
})
test("DateField selects an ISO date", async () => {
  let value: unknown
  const screen = await render(
    <DateField
      label="마감일"
      defaultValue="2026-12-16"
      onValueChange={(v) => {
        value = v
      }}
    />,
  )
  await screen.getByRole("button", { name: "마감일 달력 열기" }).click()
  await expect
    .poll(() => document.querySelector('[data-slot="calendar-day"][data-value="2026-12-17"]'))
    .toBeTruthy()
  document
    .querySelector<HTMLElement>('[data-slot="calendar-day"][data-value="2026-12-17"]')
    ?.click()
  await expect.poll(() => value).toBe("2026-12-17")
})
test("RichTextEditor emits formatted JSON", async () => {
  let doc = ""
  const screen = await render(
    <RichTextEditor
      label="메모"
      onValueChange={(v) => {
        doc = JSON.stringify(v)
      }}
    />,
  )
  const field = screen.getByRole("textbox", { name: "메모" })
  await field.click()
  await userEvent.keyboard("{Control>}b{/Control}hello")
  await expect.poll(() => doc).toContain("bold")
  expect(doc).toContain("hello")
})
