import { Resizable, ResizableHandle, ResizablePanel } from "../../index"

export default function Example() {
  return (
    <Resizable orientation="vertical" className="h-64">
      <ResizablePanel defaultSize={60} minSize={30} className="p-4">
        회의 자료
      </ResizablePanel>
      <ResizableHandle aria-label="자료 높이" />
      <ResizablePanel minSize={20} className="p-4">
        메모
      </ResizablePanel>
    </Resizable>
  )
}
