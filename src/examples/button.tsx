import type { ComponentProps } from "react"
import { useState } from "react"

import { Button } from "../index"
export default function Example(
  options: Pick<ComponentProps<typeof Button>, "variant" | "size" | "disabled">,
) {
  const [count, setCount] = useState(0)
  const [saved, setSaved] = useState(false)
  return (
    <>
      <div data-slot="row">
        <Button
          {...options}
          loadingText="저장 중"
          onClick={async () => {
            setSaved(false)
            await new Promise<void>((resolve) => setTimeout(resolve, 1500))
            setSaved(true)
          }}
        >
          일정 저장
        </Button>
        <Button variant="outline" onClick={() => setCount((v) => v + 1)}>
          추가 · {count}
        </Button>
        <Button disabled>비활성</Button>
      </div>
      <output>{saved ? "일정을 저장했어요." : ""}</output>
    </>
  )
}
