import css from "./tree.module.css"

export const treeClassName = (className?: string) => [css.root, className].filter(Boolean).join(" ")
