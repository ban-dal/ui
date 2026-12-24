import { expect, it } from "vitest"
import { userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import { Tree } from "../../index"

const items = [
  { id: "design", label: "디자인", children: [{ id: "review", label: "리뷰 메모" }] },
  { id: "old", label: "보관함", disabled: true },
  { id: "notice", label: "공지" },
]

// 필수 6/10 (빈도 3 + 치명도 3): 실패하면 키보드 사용자가 하위 항목을 열거나 선택할 수 없다.
it("방향키와 Enter는 폴더를 펼쳐 하위 항목을 선택한다", async () => {
  let selected: string[] = []
  const screen = await render(
    <Tree aria-label="문서" items={items} onValueChange={(value) => (selected = value)} />,
  )
  await userEvent.tab()
  await userEvent.keyboard("{ArrowRight}{ArrowRight}")
  await expect.element(screen.getByRole("treeitem", { name: "리뷰 메모" })).toHaveFocus()
  await userEvent.keyboard("{Enter}")
  expect(selected).toEqual(["review"])
})

// 필수 5/10 (빈도 2 + 치명도 3): 실패하면 폴더를 접은 뒤 포커스가 사라져 키보드 탐색이 끊긴다.
it("하위 항목에서 ←를 두 번 누르면 상위 폴더로 돌아가 접는다", async () => {
  const screen = await render(
    <Tree aria-label="문서" items={items} defaultExpanded={["design"]} defaultValue={["review"]} />,
  )
  await userEvent.tab()
  await userEvent.keyboard("{ArrowLeft}{ArrowLeft}")
  const folder = screen.getByRole("treeitem", { name: "디자인" })
  await expect.element(folder).toHaveFocus()
  await expect.element(folder).toHaveAttribute("aria-expanded", "false")
})

// 필수 6/10 (빈도 2 + 치명도 4): 실패하면 고를 수 없는 항목이 선택된 값에 섞인다.
it("비활성 항목은 방향키로 건너뛰고 눌러도 선택하지 않는다", async () => {
  const changes: string[][] = []
  const screen = await render(
    <Tree aria-label="문서" items={items} onValueChange={(value) => changes.push(value)} />,
  )
  screen
    .getByRole("treeitem", { name: "보관함" })
    .element()
    .querySelector<HTMLElement>('[data-slot="tree-label"]')!
    .click()
  expect(changes).toEqual([])
  await userEvent.tab()
  await userEvent.keyboard("{ArrowDown}")
  await expect.element(screen.getByRole("treeitem", { name: "공지" })).toHaveFocus()
})

// 필수 6/10 (빈도 2 + 치명도 4): 실패하면 막아 둔 항목이 선택된 채 저장된다.
it("비활성 항목은 포커스가 있어도 Enter로 선택하지 않는다", async () => {
  const changes: string[][] = []
  const screen = await render(
    <Tree
      aria-label="파일"
      items={[{ id: "locked", label: "잠긴 파일", disabled: true }]}
      onValueChange={(value) => changes.push(value)}
    />,
  )
  screen.getByRole("treeitem").element().focus()
  await userEvent.keyboard("{Enter} ")
  expect(changes).toEqual([])
})

// 필수 5/10 (빈도 2 + 치명도 3): 실패하면 항목 안의 버튼을 키보드로 누를 수 없고 이름도 입력할 수 없다.
it("항목 안의 버튼과 입력창에서 누른 키는 항목을 선택하지 않고 그대로 전달한다", async () => {
  const changes: string[][] = []
  let pressed = 0
  const screen = await render(
    <Tree
      aria-label="파일"
      items={[{ id: "a", label: "ab c 문서" }]}
      onValueChange={(value) => changes.push(value)}
    >
      {() => (
        <>
          <input aria-label="이름" />
          <button onClick={() => pressed++}>더 보기</button>
        </>
      )}
    </Tree>,
  )
  const input = screen.getByRole("textbox", { name: "이름" })
  await input.click()
  await userEvent.keyboard("ab c")
  await expect.element(input).toHaveValue("ab c")
  screen.getByRole("button", { name: "더 보기" }).element().focus()
  await userEvent.keyboard("{Enter}")
  expect(pressed).toBe(1)
  expect(changes).toEqual([])
})
