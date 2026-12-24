import { cx } from "../shared/class-name"
import field from "../shared/field.module.css"
import css from "./color-picker.module.css"

export const colorPickerClassName = (className?: string) => cx(css.root, className)
export const colorPickerInputClassName = cx(field.surface, field.states)
