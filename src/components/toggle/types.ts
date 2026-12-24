import type { ComponentPropsWithRef } from "react"

export interface ToggleIconProps extends ComponentPropsWithRef<"span"> {
  /** fill을 지정하면 눌린 상태에서 아이콘 안쪽을 채웁니다. */
  variant?: "fill"
}
