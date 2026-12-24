import { expect, it } from "vitest"
import { userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import CommandExample from "../../examples/command"

// 필수 7/10 (빈도 4 + 치명도 3): 실패하면 검색한 명령을 키보드로 실행할 수 없거나 다른 명령이 실행된다.
it("초성으로 찾은 명령은 Enter로 실행한다", async () => {
  const screen = await render(<CommandExample />)
  await screen.getByRole("combobox", { name: "명령 검색" }).fill("ㅊㅇㅈ")
  await expect.element(screen.getByRole("option", { name: /참여자 초대/ })).toBeInTheDocument()
  expect(screen.getByRole("option").elements()).toHaveLength(1)
  await userEvent.keyboard("{ArrowDown}{Enter}")
  await expect.element(screen.getByText("참여자 초대 실행")).toBeInTheDocument()
})
