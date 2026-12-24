import { expect, it } from "vitest"
import { userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import { DateInput, Field, FieldError, FieldLabel, TimeInput } from "../../index"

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

// 필수 9/10 (빈도 4 + 치명도 5): 실패하면 1:30을 입력한 사용자에게 03:00이 저장된다.
it("시각에 1:30을 입력하면 구분 기호에서 분으로 넘어가 01:30을 제출한다", async () => {
  const screen = await render(
    <form>
      <TimeInput aria-label="시작" name="start" locale="en-US" defaultValue="10:15" />
    </form>,
  )
  screen.getByRole("spinbutton", { name: "시" }).element().focus()
  await userEvent.keyboard("1:30")
  await expect.poll(() => value(screen, "start")).toBe("01:30")
})

// 필수 9/10 (빈도 4 + 치명도 5): 실패하면 한 자리 월과 일이 이어 붙어 다른 날짜가 저장된다.
it("날짜에 2026.1.6을 입력하면 2026-01-06을 제출한다", async () => {
  const screen = await render(
    <form>
      <DateInput aria-label="마감일" name="due" locale="ko-KR" />
    </form>,
  )
  screen.getByRole("spinbutton").first().element().focus()
  await userEvent.keyboard("2026.1.6")
  await expect.poll(() => value(screen, "due")).toBe("2026-01-06")
})

// 필수 6/10 (빈도 3 + 치명도 3): 실패하면 잘못된 날짜를 두고 떠나도 제출할 때까지 오류를 알 수 없다.
it("onBlur로 검증하는 Field의 날짜 입력은 구간 사이가 아니라 밖으로 나갈 때 오류를 표시한다", async () => {
  const screen = await render(
    <>
      <Field validationMode="onBlur" validate={() => "지난 날짜입니다"}>
        <FieldLabel>마감일</FieldLabel>
        <DateInput defaultValue="2026-12-09" />
        <FieldError />
      </Field>
      <button>다음</button>
    </>,
  )
  await screen.getByText("마감일").click()
  await userEvent.tab()
  await expect.element(screen.getByRole("spinbutton", { name: "월" })).toHaveFocus()
  expect(screen.getByText("지난 날짜입니다").query()).toBe(null)
  await screen.getByRole("button", { name: "다음" }).click()
  await expect.element(screen.getByText("지난 날짜입니다")).toBeInTheDocument()
})
