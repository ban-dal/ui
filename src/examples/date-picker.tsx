import type { ComponentProps } from "react"
import { useState } from "react"

import { DateField } from "../index"
export default function Example(
  options: Pick<ComponentProps<typeof DateField>, "locale" | "disabled" | "readOnly">,
) {
  const [date, setDate] = useState("2026-12-16")
  return (
    <>
      <DateField
        label="마감일"
        locale="ko-KR"
        {...options}
        defaultValue="2026-12-16"
        onValueChange={(v) => setDate(String(v ?? ""))}
      />{" "}
      <output>{date}</output>
    </>
  )
}
