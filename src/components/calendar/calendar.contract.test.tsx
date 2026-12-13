import { expect, test, vi } from "vitest"
import { render } from "vitest-browser-react"
import { Calendar } from "../../index"

test("jumping to another year and month keeps the selected date until a day is chosen", async () => {
  const change = vi.fn()
  const screen = await render(
    <Calendar locale="ko-KR" defaultValue="2026-12-16" onValueChange={change} />,
  )
  await screen.getByRole("button", { name: /연월 변경/ }).click()
  await screen.getByRole("combobox", { name: "연도" }).selectOptions("2028")
  await screen.getByRole("combobox", { name: "월" }).selectOptions("2")
  await screen.getByRole("button", { name: "연월 변경 완료" }).click()
  await expect.element(screen.getByRole("button", { name: /연월 변경/ })).toHaveFocus()
  expect(change).not.toHaveBeenCalled()
  await screen.getByRole("gridcell", { name: /2028년 2월 29일/ }).click()
  expect(change.mock.calls.map(([date]) => date)).toEqual(["2028-02-29"])
})
