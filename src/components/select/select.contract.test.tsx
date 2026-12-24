import { expect, test } from "vitest"
import { userEvent, page } from "vitest/browser"
import { render } from "vitest-browser-react"
import SelectExample from "../../examples/select"
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectItem,
  SelectItemText,
  SelectValue,
} from "../../index"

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

// 필수 8/10 (빈도 4 + 치명도 4): 실패하면 마감된 시간이 선택되거나 화면과 다른 값이 저장된다.
test("마감된 항목에서 Enter를 누르면 선택하지 않고 다음 항목을 고르면 그 값을 제출한다", async () => {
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
  await expect.element(trigger).toHaveAttribute("aria-expanded", "true")
  await expect.element(trigger).toHaveTextContent("30분")
  await userEvent.keyboard("{ArrowDown}{Enter}")
  await expect.element(trigger).toHaveTextContent("90분")
  await expect.element(trigger).toHaveFocus()
  expect(new FormData(screen.getByRole("form").element() as HTMLFormElement).get("duration")).toBe(
    "90",
  )
})

test("uncontrolled select displays its placeholder and accepts a pointer choice", async () => {
  const screen = await render(
    <Select>
      <SelectTrigger aria-label="지역">
        <SelectValue placeholder="선택" />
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

// 필수 7/10 (빈도 2 + 치명도 5): 실패하면 Select를 그리는 순간 오류가 나 화면 전체가 사라진다.
test("items 없이 SelectItemText로 이름을 적으면 트리거에 그 이름을 표시한다", async () => {
  const screen = await render(
    <Select defaultValue="seoul">
      <SelectTrigger aria-label="도시">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="seoul">
          <SelectItemText>서울</SelectItemText>
        </SelectItem>
      </SelectContent>
    </Select>,
  )
  await expect.element(screen.getByRole("combobox", { name: "도시" })).toHaveTextContent("서울")
})
