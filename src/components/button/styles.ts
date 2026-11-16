import type { ButtonSize, ButtonVariant } from "./types"

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap transition-colors select-none " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 " +
  "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-pending:cursor-wait data-pending:opacity-70"

const variants: Record<ButtonVariant, string> = {
  default: "bg-neutral-900 text-white hover:not-data-disabled:bg-neutral-700",
  secondary: "bg-neutral-100 text-neutral-900 hover:not-data-disabled:bg-neutral-200",
  outline: "border border-neutral-400 bg-white text-neutral-900 hover:not-data-disabled:bg-neutral-100",
  ghost: "text-neutral-900 hover:not-data-disabled:bg-neutral-100",
  destructive: "bg-red-700 text-white hover:not-data-disabled:bg-red-800",
}

const sizes: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
}

export function buttonClassName(variant: ButtonVariant = "default", size: ButtonSize = "md", className?: string) {
  return [base, variants[variant], sizes[size], className].filter(Boolean).join(" ")
}
