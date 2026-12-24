import css from "./color-picker.module.css"

export const colorPickerClassName = (className?: string) =>
  [css.root, className].filter(Boolean).join(" ")
