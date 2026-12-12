import { groupClassName } from "../styles"
import type { GroupProps } from "../types"

export function Group({ orientation = "horizontal", className, ...props }: GroupProps) {
  return (
    <div
      role="group"
      {...props}
      data-slot="group"
      data-orientation={orientation}
      className={[groupClassName, className].filter(Boolean).join(" ")}
    />
  )
}
