import { FileText, Folder } from "lucide-react"
import { useState } from "react"
import { Tree, type TreeItem } from "../index"

const files: TreeItem[] = [
  {
    id: "design",
    label: "디자인",
    icon: <Folder aria-hidden />,
    children: [
      { id: "review", label: "리뷰 메모", icon: <FileText aria-hidden /> },
      { id: "guide", label: "스타일 가이드", icon: <FileText aria-hidden /> },
    ],
  },
  {
    id: "meeting",
    label: "회의록",
    icon: <Folder aria-hidden />,
    children: [{ id: "weekly", label: "주간 회의", icon: <FileText aria-hidden /> }],
  },
  { id: "notice", label: "공지", icon: <FileText aria-hidden /> },
]

export default function Example() {
  const [selected, setSelected] = useState(["review"])
  return (
    <Tree
      aria-label="문서"
      items={files}
      defaultExpanded={["design"]}
      value={selected}
      onValueChange={setSelected}
    />
  )
}
