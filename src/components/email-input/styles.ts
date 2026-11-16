import { comboboxControlClassName } from "../combobox/styles"
import type { InputSize } from "../input/types"
import css from "./email-input.module.css"

// EmailInput draws the same field and suggestion list as Combobox, so it reuses Combobox's module for them.
export {
  comboboxIconButtonClassName as emailInputIconButtonClassName,
  comboboxInputClassName as emailInputInputClassName,
  comboboxItemClassName as emailInputItemClassName,
  comboboxListClassName as emailInputListClassName,
  comboboxListHeightClassName as emailInputListHeightClassName,
  comboboxPopupClassName as emailInputPopupClassName,
  comboboxPositionedPopupClassName as emailInputPositionedPopupClassName,
  comboboxPositionerClassName as emailInputPositionerClassName,
} from "../combobox/styles"

export function emailInputControlClassName(size?: InputSize, className?: string) {
  return comboboxControlClassName(size, [css.control, className].filter(Boolean).join(" "))
}

export const emailInputMirrorClassName = css.mirror
export const emailInputMirrorAddedClassName = css.mirrorAdded
