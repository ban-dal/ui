import { expect, it } from "vitest"
import { render } from "vitest-browser-react"
import { SelectTrigger, Select, Switch } from "../../index"

// 필수 7/10 (빈도 4 + 치명도 3): 실패하면 className을 넘긴 부품의 기본 스타일이 통째로 사라진다.
it("className을 넘긴 부품은 기본 클래스와 넘긴 클래스를 모두 갖는다", async () => {
  const { container } = await render(
    <Select>
      <SelectTrigger />
      <SelectTrigger className="w-full" />
    </Select>,
  )
  const [plain, custom] = container.querySelectorAll('[data-slot="select-trigger"]')
  expect(plain.classList.length).toBeGreaterThan(0)
  expect([...custom.classList]).toEqual([...plain.classList, "w-full"])
})

// 필수 5/10 (빈도 2 + 치명도 3): 실패하면 상태에 따라 바꾸는 클래스가 적용되지 않는다.
it("className이 함수면 상태를 넘겨 반환한 클래스를 기본 클래스에 더한다", async () => {
  const { container } = await render(
    <Switch
      defaultChecked
      aria-label="알림"
      className={(state) => (state.checked ? "on" : "off")}
    />,
  )
  const control = container.querySelector('[data-slot="switch"]')!
  expect(control.classList).toContain("on")
  expect(control.classList.length).toBeGreaterThan(1)
})
