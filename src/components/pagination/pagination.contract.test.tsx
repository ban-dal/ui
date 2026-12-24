import { expect, it } from "vitest"
import { userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import { Pagination } from "../../index"

// 필수 6/10 (빈도 3 + 치명도 3): 실패하면 마지막 쪽에서 포커스가 사라져 처음부터 다시 이동해야 한다.
it("마지막 쪽에 도달한 다음 버튼은 포커스를 유지하고 더 넘기지 않는다", async () => {
  const changes: number[] = []
  const screen = await render(
    <Pagination pageCount={3} defaultPage={2} onPageChange={(page) => changes.push(page)} />,
  )
  const next = screen.getByRole("button", { name: "다음 쪽" })
  next.element().focus()
  await userEvent.keyboard("{Enter}{Enter}")
  expect(changes).toEqual([3])
  await expect.element(next).toHaveFocus()
  await expect.element(next).toHaveAttribute("aria-disabled", "true")
  await expect
    .element(screen.getByRole("button", { name: "3쪽" }))
    .toHaveAttribute("aria-current", "page")
})

// 필수 6/10 (빈도 3 + 치명도 3): 실패하면 링크로 만든 쪽 이동에서 끝에 닿는 순간 포커스가 문서 처음으로 돌아간다.
it("getHref를 쓴 다음 쪽 링크는 마지막 쪽에서도 포커스를 유지한다", async () => {
  const screen = await render(
    // 테스트 화면을 옮기지 않도록 같은 문서 안의 주소를 쓴다.
    <Pagination pageCount={2} getHref={(page) => "#" + page} />,
  )
  const next = screen.getByRole("link", { name: "다음 쪽" })
  next.element().focus()
  await userEvent.keyboard("{Enter}")
  await expect.element(next).toHaveAttribute("aria-disabled", "true")
  await expect.element(next).toHaveFocus()
  await expect.element(next).not.toHaveAttribute("href")
})
