import { useState } from "react"
import { expect, it } from "vitest"
import { userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import {
  DateField,
  DatePicker,
  DatePickerInput,
  type CalendarRange,
  type DatePickerProps,
} from "../../index"

const Range = (props: Omit<DatePickerProps<"range">, "mode" | "children">) => (
  <DatePicker mode="range" {...props}>
    <DatePickerInput aria-label="시작일" />
    <DatePickerInput end aria-label="종료일" />
  </DatePicker>
)
const segment = (screen: Awaited<ReturnType<typeof render>>, group: string, name: string) =>
  screen.getByRole("group", { name: group }).getByRole("spinbutton", { name })

// 필수 9/10 (빈도 4 + 치명도 5): 실패하면 종료일만 고쳤는데 시작일까지 다른 날짜로 저장된다.
it("기간의 종료일 일 구간에 25를 입력하면 시작일은 그대로 두고 종료일만 바꾼다", async () => {
  const changes: (CalendarRange | null)[] = []
  const screen = await render(
    <Range
      defaultValue={["2026-12-16", "2026-12-19"]}
      onValueChange={(value) => changes.push(value)}
    />,
  )
  segment(screen, "종료일", "일").element().focus()
  await userEvent.keyboard("25")
  await expect.poll(() => changes.at(-1)).toEqual(["2026-12-16", "2026-12-25"])
  // 두 번째 글자를 누르기 전의 12월 2일이 시작일로 저장되면 안 된다.
  expect(changes.filter(Boolean)).toHaveLength(1)
})

// 필수 7/10 (빈도 3 + 치명도 4): 실패하면 끝이 시작보다 빠른 기간이 오류 표시 없이 저장된다.
it("종료일을 시작일보다 앞선 날짜로 입력하면 값을 비우고 오류로 표시한다", async () => {
  const changes: (CalendarRange | null)[] = []
  const screen = await render(
    <Range
      defaultValue={["2026-12-16", "2026-12-19"]}
      onValueChange={(value) => changes.push(value)}
    />,
  )
  segment(screen, "종료일", "일").element().focus()
  await userEvent.keyboard("05")
  await expect.element(segment(screen, "종료일", "일")).toHaveAttribute("aria-invalid", "true")
  expect(changes.at(-1)).toBe(null)
})

// 필수 7/10 (빈도 3 + 치명도 4): 실패하면 예약할 수 없는 날짜가 안내 없이 저장된다.
it("선택할 수 없는 날짜를 직접 입력하면 오류로 표시한다", async () => {
  const screen = await render(
    <DateField
      label="예약일"
      defaultValue="2026-12-16"
      isDateUnavailable={(date) => date === "2026-12-25"}
    />,
  )
  const day = segment(screen, "예약일", "일")
  day.element().focus()
  await userEvent.keyboard("25")
  await expect.element(day).toHaveAttribute("aria-invalid", "true")
})

// 필수 6/10 (빈도 2 + 치명도 4): 실패하면 비운 기간에 예전 날짜가 다시 나타나 그대로 저장될 수 있다.
it("시작일만 입력한 뒤 앱이 기간을 정했다가 비우면 두 입력창이 모두 빈다", async () => {
  function Example() {
    const [value, setValue] = useState<CalendarRange | null>(null)
    return (
      <>
        <Range value={value} onValueChange={setValue} />
        <button onClick={() => setValue(["2026-12-20", "2026-12-22"])}>채우기</button>
        <button onClick={() => setValue(null)}>비우기</button>
      </>
    )
  }
  const screen = await render(<Example />)
  segment(screen, "시작일", "연도").element().focus()
  await userEvent.keyboard("20261216")
  await screen.getByRole("button", { name: "채우기" }).click()
  await expect.element(segment(screen, "시작일", "일")).toHaveValue("20")
  await screen.getByRole("button", { name: "비우기" }).click()
  await expect.element(segment(screen, "시작일", "일")).toHaveValue("")
})

// 필수 8/10 (빈도 3 + 치명도 5): 실패하면 값이 빈 문자열인 폼을 여는 순간 화면 전체가 사라진다.
it("value가 빈 문자열이면 날짜를 선택하지 않은 상태로 표시한다", async () => {
  const screen = await render(<DateField label="날짜" value="" defaultOpen />)
  await expect.element(segment(screen, "날짜", "일")).toHaveValue("")
})
