import { inputGroupClassName } from "../input/styles"
import type { InputSize } from "../input/types"
import css from "./combobox.module.css"

export { inputClassName as comboboxInputClassName } from "../input/styles"

export function comboboxControlClassName(size?: InputSize, className?: string) {
  return inputGroupClassName(size, [css.control, className].filter(Boolean).join(" "))
}

export const comboboxIconButtonClassName = css.iconButton
export const comboboxChevronClassName = css.chevron
export const comboboxListHeightClassName = css.listHeight
export const comboboxPositionerClassName = css.positioner
export const comboboxPopupClassName = css.popup
export const comboboxListClassName = css.list
export const comboboxItemClassName = css.item
export const comboboxLeavingClassName = css.leaving
export const comboboxPositionedPopupClassName = css.positioned
export const comboboxItemIndicatorClassName = css.indicator
export const comboboxEmptyClassName = css.empty
export const comboboxMatchRestClassName = css.matchRest
export const comboboxMatchClassName = css.match
export const comboboxIconClassName = css.icon
