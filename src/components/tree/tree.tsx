import { ChevronRight } from "lucide-react"
import { useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent } from "react"
import { mergeClassName } from "../shared/class-name"
import { handle } from "../shared/handler"
import { useControlled } from "../shared/use-controlled"
import { findByText, visibleRows } from "./navigation"
import { treeStyles as css } from "./styles"
import type { TreeItem, TreeProps } from "./types"

export function Tree({
  items,
  value,
  defaultValue = [],
  onValueChange,
  expanded: controlledExpanded,
  defaultExpanded = [],
  onExpandedChange,
  multiple = false,
  children: renderItem,
  className,
  ...props
}: TreeProps) {
  const [selected, setSelected] = useControlled(value, defaultValue)
  const [expandedIds, setExpanded] = useControlled(controlledExpanded, defaultExpanded)
  const [focused, setFocused] = useState<string | null>(null)
  const nodes = useRef(new Map<string, HTMLLIElement>())
  const typed = useRef({ text: "", time: 0 })

  const expanded = new Set(expandedIds)
  const rows = visibleRows(items, expanded)
  // 접거나 목록이 바뀌어 사라진 항목 대신 선택한 항목이나 첫 항목으로 들어온다.
  const active =
    rows.find(({ item }) => item.id === focused) ??
    rows.find(({ item }) => selected.includes(item.id) && !item.disabled) ??
    rows.find(({ item }) => !item.disabled)

  const focus = (id: string | undefined | null) => {
    if (id) nodes.current.get(id)?.focus()
  }
  const toggle = (item: TreeItem, open = !expanded.has(item.id)) => {
    if (!item.children || open === expanded.has(item.id)) return
    const next = open ? [...expandedIds, item.id] : expandedIds.filter((id) => id !== item.id)
    setExpanded(next)
    onExpandedChange?.(next)
  }
  const select = (item: TreeItem) => {
    if (item.disabled) return
    const next = !multiple
      ? [item.id]
      : selected.includes(item.id)
        ? selected.filter((id) => id !== item.id)
        : [...selected, item.id]
    setSelected(next)
    onValueChange?.(next)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (!active || event.metaKey || event.ctrlKey || event.altKey) return
    const { item, parent } = active
    // 항목 안에 넣은 버튼과 입력창의 키는 그대로 둔다.
    if (event.target !== nodes.current.get(item.id)) return
    const enabled = rows.filter((row) => !row.item.disabled)
    const at = enabled.indexOf(active)
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl"
    const open = expanded.has(item.id)
    const actions: Record<string, () => void> = {
      ArrowDown: () => focus(enabled[at + 1]?.item.id),
      ArrowUp: () => focus(enabled[at - 1]?.item.id),
      [rtl ? "ArrowLeft" : "ArrowRight"]: () => {
        if (!open) toggle(item, true)
        else focus(item.children?.find((child) => !child.disabled)?.id)
      },
      [rtl ? "ArrowRight" : "ArrowLeft"]: () => {
        if (open) toggle(item, false)
        else focus(parent)
      },
      Home: () => focus(enabled[0]?.item.id),
      End: () => focus(enabled.at(-1)?.item.id),
      Enter: () => select(item),
      " ": () => select(item),
    }
    if (event.key === " " && event.timeStamp - typed.current.time < 500) {
      // "새 문서"처럼 띄어쓰기가 있는 이름을 찾는 중이다.
      event.preventDefault()
      return search(" ", rows.indexOf(active), event.timeStamp)
    }
    if (actions[event.key]) {
      event.preventDefault()
      actions[event.key]()
    } else if (event.key.length === 1) search(event.key, rows.indexOf(active), event.timeStamp)
  }
  const search = (key: string, from: number, now: number) => {
    const text = (now - typed.current.time < 500 ? typed.current.text : "") + key
    typed.current = { text, time: now }
    focus(findByText(rows, from, text)?.item.id)
  }

  const renderRows = (list: TreeItem[], level: number) =>
    list.map((item, index) => {
      const isExpanded = expanded.has(item.id)
      const isSelected = selected.includes(item.id)
      const press = (event: MouseEvent) => {
        event.stopPropagation()
        if (item.disabled || (event.target as Element).closest("button, input, select, textarea"))
          return
        select(item)
        toggle(item)
      }
      return (
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events
        <li
          key={item.id}
          ref={(node) => {
            if (node) nodes.current.set(item.id, node)
            else nodes.current.delete(item.id)
          }}
          role="treeitem"
          data-slot="tree-item"
          className={css.item}
          aria-label={item.label}
          aria-level={level}
          aria-setsize={list.length}
          aria-posinset={index + 1}
          aria-expanded={item.children ? isExpanded : undefined}
          aria-selected={isSelected}
          aria-disabled={item.disabled || undefined}
          tabIndex={item.id === active?.item.id ? 0 : -1}
          onFocus={(event) => {
            event.stopPropagation()
            setFocused(item.id)
          }}
          onClick={press}
        >
          <div
            data-slot="tree-label"
            className={css.label}
            data-selected={isSelected ? "" : undefined}
            data-disabled={item.disabled ? "" : undefined}
            style={{ "--tree-level": level } as CSSProperties}
          >
            <span
              data-slot="tree-indicator"
              className={css.indicator}
              data-expanded={isExpanded ? "" : undefined}
            >
              {item.children && <ChevronRight aria-hidden />}
            </span>
            {renderItem?.(item, { expanded: isExpanded, selected: isSelected, level }) ?? (
              <>
                {item.icon}
                <span data-slot="tree-text" className={css.text}>
                  {item.label}
                </span>
              </>
            )}
          </div>
          {item.children && isExpanded && (
            <ul role="group" data-slot="tree-group" className={css.group}>
              {renderRows(item.children, level + 1)}
            </ul>
          )}
        </li>
      )
    })

  return (
    <ul
      role="tree"
      data-slot="tree"
      aria-multiselectable={multiple || undefined}
      {...props}
      className={mergeClassName(css.root, className)}
      onKeyDown={(event) => handle(event, props.onKeyDown, onKeyDown)}
    >
      {renderRows(items, 1)}
    </ul>
  )
}
