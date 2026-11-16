import type { InputSize } from "./types"

// The border, fill and focus ring sit on the group so addons and the clear button share one box.
// State comes from the native input (field-* variants in globals.css), the same for every implementation.
// The ring follows only the input's :focus-visible, so a focused clear button keeps its own ring.
//
// Focus fades the border and a fixed 3px halo in; only colors change, so nothing moves and the
// transition stays under reduced motion. The halo is always 3px and transparent at rest: animating its
// width would make the box appear to grow. outline-hidden keeps a ring in forced-colors mode,
// where box-shadow is dropped.
const group =
  "flex w-full items-center gap-2 rounded-control border border-field bg-field px-3 text-default shadow-xs cursor-text " +
  "ring-3 ring-transparent transition-[border-color,box-shadow,background-color] " +
  "field-hover:border-field-hover " +
  "field-focus:not-field-invalid:border-focus field-focus:ring-focus field-focus:outline-hidden " +
  "field-invalid:border-error field-invalid:field-focus:ring-error " +
  "has-[input[readonly]]:bg-muted " +
  "has-[input:disabled]:cursor-not-allowed has-[input:disabled]:bg-muted has-[input:disabled]:shadow-none has-[input:disabled]:opacity-50"

// 16px text below the sm breakpoint stops iOS Safari from zooming the page when the input takes focus.
const groupSizes: Record<InputSize, string> = {
  sm: "h-8 text-base sm:text-sm",
  md: "h-10 text-base sm:text-sm",
  lg: "h-12 px-4 text-base",
}

export function inputGroupClassName(size: InputSize = "md", className?: string) {
  return [group, groupSizes[size], className].filter(Boolean).join(" ")
}

export const inputClassName =
  "h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-placeholder disabled:cursor-not-allowed"

export const inputAddonClassName = "flex shrink-0 items-center text-muted select-none"

// 24px meets the WCAG 2.2 minimum target size; the negative margin keeps the group's padding visually even.
export const inputClearClassName =
  "-mr-1 inline-flex size-6 shrink-0 cursor-default items-center justify-center rounded-sm text-muted " +
  "hover:text-default focus-visible:outline-2 focus-visible:outline-focus"
