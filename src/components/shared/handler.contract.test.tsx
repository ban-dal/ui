import { expect, it } from "vitest"
import { render } from "vitest-browser-react"
import { Calendar, CalendarHeading, CalendarNext } from "../../index"

// 필수 5/10 (빈도 2 + 치명도 3): 실패하면 클릭을 기록하려고 핸들러를 넘긴 버튼이 달을 옮기지 않는다.
it("CalendarNext에 onClick을 넘기면 핸들러를 실행하고 달도 옮긴다", async () => {
  let clicks = 0
  const screen = await render(
    <Calendar defaultMonth="2026-12-01">
      <CalendarHeading />
      <CalendarNext onClick={() => clicks++} />
    </Calendar>,
  )
  await screen.getByRole("button", { name: "다음 달" }).click()
  await expect.element(screen.getByText("2027년 1월")).toBeInTheDocument()
  expect(clicks).toBe(1)
})
