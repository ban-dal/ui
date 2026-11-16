import type { ButtonSize, ButtonVariant } from "./types"

const base =
  "relative inline-flex items-center justify-center rounded-control font-medium whitespace-nowrap select-none " +
  "transition-[color,background-color,border-color,scale] motion-safe:active:interactive:scale-97 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus " +
  // Base UI also sets data-disabled while pending; pending must look busy, not unavailable.
  "data-disabled:not-data-pending:cursor-not-allowed data-disabled:not-data-pending:opacity-50 data-pending:cursor-wait"

const variants: Record<ButtonVariant, string> = {
  default: "bg-primary text-on-primary hover:interactive:bg-primary-hover",
  secondary: "bg-secondary text-on-secondary hover:interactive:bg-secondary-hover",
  outline: "border border-input bg-canvas text-default hover:interactive:bg-muted",
  ghost: "text-default hover:interactive:bg-muted",
  destructive: "bg-destructive text-on-destructive hover:interactive:bg-destructive-hover",
}

const sizes: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
}

// opacity, not visibility: hidden text would drop out of the accessible name and the width would collapse.
export const buttonLabelClassName =
  "inline-flex items-center justify-center gap-2 transition-opacity in-data-pending:opacity-0"

// Enter waits 100ms so quick actions never flash a spinner; leaving has no delay.
export const buttonSpinnerClassName =
  "pointer-events-none absolute inset-0 m-auto size-4 scale-90 opacity-0 transition-[opacity,scale] " +
  "in-data-pending:scale-100 in-data-pending:opacity-100 in-data-pending:delay-100 " +
  "in-data-pending:animate-spin motion-reduce:[animation-duration:6s]"

export function buttonClassName(variant: ButtonVariant = "default", size: ButtonSize = "md", className?: string) {
  return [base, variants[variant], sizes[size], className].filter(Boolean).join(" ")
}
