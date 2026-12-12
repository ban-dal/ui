import type { ComponentPropsWithRef, ReactNode } from "react"

export interface GroupProps extends ComponentPropsWithRef<"div"> {
  children: ReactNode
  orientation?: "horizontal" | "vertical"
  "aria-label"?: string
  "aria-labelledby"?: string
  className?: string
}
