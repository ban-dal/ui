import { cx } from "../shared/class-name"
import popup from "../shared/popup.module.css"

export const hoverCardStyles = {
  content: cx(popup.surface, popup.card, popup.grow),
  positioner: popup.positioner,
}
