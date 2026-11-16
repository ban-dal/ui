import type { ButtonSize, ButtonVariant } from "./types"

const base =
  "inline-flex items-center justify-center gap-2 rounded-control font-medium whitespace-nowrap transition-colors select-none " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus " +
  "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-pending:cursor-wait data-pending:opacity-70"

const variants: Record<ButtonVariant, string> = {
  default: "bg-primary text-on-primary hover:not-data-disabled:bg-primary-hover",
  secondary: "bg-secondary text-on-secondary hover:not-data-disabled:bg-secondary-hover",
  outline: "border border-input bg-canvas text-default hover:not-data-disabled:bg-muted",
  ghost: "text-default hover:not-data-disabled:bg-muted",
  destructive: "bg-destructive text-on-destructive hover:not-data-disabled:bg-destructive-hover",
}

const sizes: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
}

export function buttonClassName(variant: ButtonVariant = "default", size: ButtonSize = "md", className?: string) {
  return [base, variants[variant], sizes[size], className].filter(Boolean).join(" ")
}
