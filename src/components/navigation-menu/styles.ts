import { cx } from "../shared/class-name"
import glyph from "../shared/glyph.module.css"
import popup from "../shared/popup.module.css"
import css from "./navigation-menu.module.css"

export const navigationMenuStyles = {
  list: css.list,
  trigger: cx(glyph.chevron, css.trigger),
  link: css.link,
  content: css.content,
  popup: cx(popup.surface, popup.grow, css.popup),
  viewport: css.viewport,
  positioner: popup.positioner,
}
