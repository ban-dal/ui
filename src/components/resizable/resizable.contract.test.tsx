import { expect, it } from "vitest"
import { userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import { Resizable, ResizableHandle, ResizablePanel } from "../../index"

// 필수 5/10 (빈도 2 + 치명도 3): 실패하면 마우스를 쓰지 않는 사용자가 영역 크기를 바꾸거나 되돌릴 수 없다.
it("구분선의 방향키는 최소 크기까지 줄이고 Enter는 접었다가 이전 크기로 펼친다", async () => {
  const screen = await render(
    <Resizable style={{ width: 600, height: 200 }}>
      <ResizablePanel defaultSize={24} minSize={20} collapsible>
        <button>숨길 버튼</button>
      </ResizablePanel>
      <ResizableHandle aria-label="목록 너비" />
      <ResizablePanel>본문</ResizablePanel>
    </Resizable>,
  )
  const handle = screen.getByRole("separator", { name: "목록 너비" })
  handle.element().focus()
  await userEvent.keyboard("{ArrowLeft}")
  await expect.element(handle).toHaveAttribute("aria-valuenow", "22")
  await userEvent.keyboard("{Enter}")
  await expect.element(handle).toHaveAttribute("aria-valuenow", "0")
  // 보이지 않는 버튼으로 포커스가 들어가지 않아야 한다.
  await userEvent.tab({ shift: true })
  expect(document.activeElement?.textContent).not.toBe("숨길 버튼")
  handle.element().focus()
  await userEvent.keyboard("{Enter}")
  await expect.element(handle).toHaveAttribute("aria-valuenow", "22")
})

// 필수 5/10 (빈도 2 + 치명도 3): 실패하면 오른쪽 패널을 키보드로 접거나 다시 펼칠 수 없다.
it("뒤 패널만 접을 수 있으면 Enter로 접었다 펼치고 방향키로도 다시 펼친다", async () => {
  const screen = await render(
    <Resizable style={{ width: 600, height: 200 }}>
      <ResizablePanel>본문</ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={30} minSize={20} collapsible>
        정보
      </ResizablePanel>
    </Resizable>,
  )
  const handle = screen.getByRole("separator")
  handle.element().focus()
  await userEvent.keyboard("{Enter}")
  await expect.element(handle).toHaveAttribute("aria-valuenow", "100")
  await userEvent.keyboard("{Enter}")
  await expect.element(handle).toHaveAttribute("aria-valuenow", "70")
  await userEvent.keyboard("{Enter}{ArrowLeft}")
  await expect.element(handle).toHaveAttribute("aria-valuenow", "80")
})

// 필수 7/10 (빈도 2 + 치명도 5): 실패하면 옆 패널을 숨길 때 작성하던 내용이 사라진다.
it("앞 패널을 없애도 남은 패널에 입력한 내용은 유지한다", async () => {
  const Example = ({ sidebar }: { sidebar: boolean }) => (
    <Resizable>
      {sidebar && <ResizablePanel key="side">목록</ResizablePanel>}
      {sidebar && <ResizableHandle key="handle" />}
      <ResizablePanel key="main">
        <input aria-label="본문" />
      </ResizablePanel>
    </Resizable>
  )
  const screen = await render(<Example sidebar />)
  await screen.getByRole("textbox").fill("작성 중")
  await screen.rerender(<Example sidebar={false} />)
  await expect.element(screen.getByRole("textbox")).toHaveValue("작성 중")
})
