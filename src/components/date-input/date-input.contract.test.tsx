import { expect, it } from "vitest"
import { userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import { DateInput, TimeInput } from "../../index"

const value = (screen: { container: Element }, name: string) =>
  new FormData(screen.container.querySelector("form")!).get(name)

// 필수 9/10 (빈도 4 + 치명도 5): 실패하면 사용자가 입력한 날짜와 다른 날짜가 저장된다.
it("구간에 이어서 입력한 숫자는 ISO 날짜로 제출한다", async () => {
  const screen = await render(
    <form>
      <DateInput aria-label="마감일" name="due" locale="ko-KR" />
    </form>,
  )
  screen.getByRole("spinbutton").first().element().focus()
  await userEvent.keyboard("20261209")
  await expect.poll(() => value(screen, "due")).toBe("2026-12-09")
})

// 필수 8/10 (빈도 4 + 치명도 4): 실패하면 다 채우지 않은 시각이 저장되거나 오후가 오전으로 바뀐다.
it("구간을 모두 채운 시각만 24시간 형식으로 제출한다", async () => {
  const screen = await render(
    <form>
      <TimeInput aria-label="시작" name="start" locale="en-US" />
    </form>,
  )
  screen.getByRole("spinbutton").first().element().focus()
  await userEvent.keyboard("0230")
  expect(value(screen, "start") || null).toBe(null)
  await userEvent.keyboard("p")
  await expect.poll(() => value(screen, "start")).toBe("14:30")
})
