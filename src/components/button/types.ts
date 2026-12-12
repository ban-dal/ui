import type { MouseEvent, ReactNode } from "react"

export const buttonVariants = ["default", "secondary", "outline", "ghost", "destructive"] as const
export const buttonSizes = ["sm", "md", "lg"] as const

export type ButtonVariant = (typeof buttonVariants)[number]
export type ButtonSize = (typeof buttonSizes)[number]

export interface ButtonProps {
  children: ReactNode
  loadingText?: string
  variant?: ButtonVariant
  size?: ButtonSize
  type?: "button" | "submit" | "reset"
  disabled?: boolean
  focusableWhenDisabled?: boolean
  onClick?: (event: MouseEvent<HTMLElement>) => void | Promise<unknown>
  className?: string
  "aria-label"?: string
  "aria-describedby"?: string
}
