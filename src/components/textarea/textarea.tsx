import { Field } from "@base-ui/react/field"
import type { ComponentPropsWithRef } from "react"
import { mergeClassName } from "../shared/class-name"
import { textareaStyles as css } from "./styles"
import type { TextareaProps } from "./types"

export function Textarea({ autoResize, invalid, onValueChange, ref, ...props }: TextareaProps) {
  return (
    <Field.Control
      render={<textarea ref={ref} />}
      data-slot="textarea"
      data-auto-resize={autoResize || undefined}
      aria-invalid={invalid || undefined}
      onValueChange={onValueChange && ((value) => onValueChange(value))}
      // Field.Control의 타입은 input 기준이지만 속성은 render로 넘긴 textarea에 전달된다.
      {...(props as Omit<ComponentPropsWithRef<"input">, "value" | "defaultValue" | "ref">)}
      className={mergeClassName(css.root, props.className)}
    />
  )
}
