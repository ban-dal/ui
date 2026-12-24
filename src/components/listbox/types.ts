import type { ListboxPreview as Base } from "@base-ui/react/listbox"
import type { ComponentProps } from "react"

type Selected<Value, Multiple> = Multiple extends true | "opt-in" ? Value[] : Value | null

/** Base UI는 값을 unknown으로 받으므로 선택 방식에 맞춰 타입을 좁힌다. */
export type ListboxProps<Value, Multiple extends boolean | "opt-in" | undefined = false> = Omit<
  ComponentProps<typeof Base.Root>,
  "value" | "defaultValue" | "onValueChange" | "multiple"
> & {
  multiple?: Multiple
  value?: Selected<Value, Multiple>
  defaultValue?: Selected<Value, Multiple>
  onValueChange?: (value: Selected<Value, Multiple>, details: Base.Root.ChangeEventDetails) => void
}
