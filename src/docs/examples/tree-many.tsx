import { useState } from "react"
import { Tree } from "../../index"

const teams = [
  {
    id: "product",
    label: "제품",
    children: [
      { id: "design", label: "디자인" },
      { id: "dev", label: "개발" },
    ],
  },
  { id: "sales", label: "영업" },
  { id: "archive", label: "해체된 팀", disabled: true },
]

export default function Example() {
  const [selected, setSelected] = useState(["design"])
  return (
    <div data-slot="stack">
      <Tree
        multiple
        aria-label="공유할 팀"
        items={teams}
        defaultExpanded={["product"]}
        value={selected}
        onValueChange={setSelected}
      />
      <output>{selected.length}개 팀 선택</output>
    </div>
  )
}
