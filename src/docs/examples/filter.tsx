import { useState } from "react"

import { Input, Switch, SwitchThumb } from "../../index"
export default function Example() {
  const [q, setQ] = useState("")
  const [only, setOnly] = useState(false)
  return (
    <div data-slot="stack">
      <Input
        type="search"
        aria-label="문서명"
        value={q}
        onValueChange={setQ}
        placeholder="문서 검색"
      />
      <label data-slot="label">
        <Switch checked={only} onCheckedChange={setOnly}>
          <SwitchThumb />
        </Switch>
        내 문서만
      </label>
      <output>
        {["설계 초안", "설계 검토", "회의록"]
          .filter((s, i) => s.includes(q) && (!only || i === 0))
          .join(" · ") || "결과 없음"}
      </output>
    </div>
  )
}
