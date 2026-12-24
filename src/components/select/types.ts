import type { Select } from "@base-ui/react/select"
import type { ComponentProps, ComponentPropsWithRef } from "react"
import type { PlacementProps } from "../shared/placement"

export type SelectProps<Value, Multiple extends boolean | undefined = false> = Select.Root.Props<
  Value,
  Multiple
>

export interface SelectContentProps extends PlacementProps, ComponentProps<typeof Select.Popup> {}

export type SelectClearProps = ComponentPropsWithRef<"button">
