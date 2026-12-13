import { tableClassName, tableContainerClassName } from "./styles"
import type { TableProps } from "./types"

export function Table({
  variant = "default",
  size = "regular",
  striped = false,
  className,
  ...props
}: TableProps) {
  const named = props["aria-label"] || props["aria-labelledby"]
  return (
    <div
      data-slot="table-container"
      data-variant={variant}
      className={tableContainerClassName}
      role={named ? "region" : undefined}
      aria-label={props["aria-label"]}
      aria-labelledby={props["aria-labelledby"]}
      tabIndex={0}
    >
      <table
        {...props}
        data-size={size}
        data-striped={striped || undefined}
        className={[tableClassName, className].filter(Boolean).join(" ")}
      />
    </div>
  )
}
