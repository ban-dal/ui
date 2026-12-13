import type { ComponentPropsWithRef, ReactNode } from "react"

export const tableVariants = ["default", "plain", "grid"] as const
export const tableSizes = ["regular", "compact", "relaxed"] as const

export type TableVariant = (typeof tableVariants)[number]
export type TableSize = (typeof tableSizes)[number]

export interface TableProps extends ComponentPropsWithRef<"table"> {
  children: ReactNode
  variant?: TableVariant
  size?: TableSize
  striped?: boolean
  "aria-label"?: string
  "aria-labelledby"?: string
}
