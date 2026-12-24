import { cx } from "../shared/class-name"
import popup from "../shared/popup.module.css"

export const autocompleteStyles = {
  item: popup.item,
  groupLabel: popup.groupLabel,
  separator: popup.separator,
  empty: popup.empty,
  content: cx(popup.surface, popup.anchored),
  positioner: popup.positioner,
}
