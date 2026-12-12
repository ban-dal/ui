import type { ComponentProps } from "react"
import type { DatePicker } from "@ui-sdk/react/date-picker"
export type DateFieldProps = Omit<ComponentProps<typeof DatePicker>, "children" | "mode"> & {
  label: string
}
