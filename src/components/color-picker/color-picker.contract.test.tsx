import { expect, it } from "vitest"
import { userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import { ColorPicker, ColorPickerArea, ColorPickerInput } from "../../index"

const Example = () => (
  <form>
    <ColorPicker aria-label="색" name="color" defaultValue="#ff0000">
      <ColorPickerArea />
      <ColorPickerInput />
    </ColorPicker>
  </form>
)
const color = (screen: { container: Element }) =>
  new FormData(screen.container.querySelector("form")!).get("color")

// 필수 7/10 (빈도 3 + 치명도 4): 실패하면 입력하다 만 색이 저장되고 사용자는 다른 색이 저장된 줄 모른다.
it("올바르지 않은 HEX는 저장하지 않고 포커스가 떠나면 이전 색으로 되돌린다", async () => {
  const screen = await render(<Example />)
  const input = screen.getByRole("textbox")
  await input.fill("#00ff00")
  expect(color(screen)).toBe("#00ff00")
  await input.fill("#zz")
  expect(color(screen)).toBe("#00ff00")
  await userEvent.tab()
  await expect.element(input).toHaveValue("#00ff00")
})

// 필수 5/10 (빈도 2 + 치명도 3): 실패하면 키보드 사용자가 색 영역에서 색을 고를 수 없다.
it("색 영역의 방향키는 채도와 명도를 바꾼 색을 폼 값에 반영한다", async () => {
  const screen = await render(<Example />)
  screen.getByRole("slider", { name: "채도" }).element().focus()
  await userEvent.keyboard("{Shift>}{ArrowLeft}{/Shift}")
  await expect.poll(() => color(screen)).toBe("#ff1919")
  await userEvent.keyboard("{Shift>}{ArrowDown}{/Shift}")
  await expect.element(screen.getByRole("slider", { name: "명도" })).toHaveValue("90")
})

// 필수 7/10 (빈도 3 + 치명도 4): 실패하면 입력한 색이 아니라 이전 색이 저장된다.
it("#f00을 입력하고 Enter를 누르면 #ff0000을 제출한다", async () => {
  let submitted: FormDataEntryValue | null = null
  const screen = await render(
    <form
      onSubmit={(event) => {
        event.preventDefault()
        submitted = new FormData(event.currentTarget).get("color")
      }}
    >
      <ColorPicker name="color" defaultValue="#112233">
        <ColorPickerInput />
      </ColorPicker>
    </form>,
  )
  await screen.getByRole("textbox").fill("#f00")
  await userEvent.keyboard("{Enter}")
  await expect.poll(() => submitted).toBe("#ff0000")
})
