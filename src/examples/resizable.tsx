import { Resizable, ResizableHandle, ResizablePanel } from "../index"

export default function Example() {
  return (
    <Resizable className="h-52">
      <ResizablePanel defaultSize={35} minSize={20} collapsible className="p-4">
        회의록 목록
      </ResizablePanel>
      <ResizableHandle aria-label="목록 너비" />
      <ResizablePanel minSize={30} className="p-4">
        10월 디자인 리뷰
      </ResizablePanel>
    </Resizable>
  )
}
