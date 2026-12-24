import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { useLayoutEffect, useRef, type ComponentProps, type ComponentPropsWithRef } from "react"
import { mergeClassName } from "../shared/class-name"
import { part } from "../shared/part"
import { resettable } from "../shared/resettable"
import { segmentedControlStyles as css } from "./styles"
import type { SegmentedControlProps } from "./types"

const Group = resettable(RadioGroup, { empty: () => null })

export function SegmentedControl<Value = string>(props: SegmentedControlProps<Value>) {
  return (
    <Group
      data-slot="segmented-control"
      {...(props as ComponentProps<typeof RadioGroup>)}
      className={mergeClassName(css.root, props.className)}
    />
  )
}

export const SegmentedControlItem = part(Radio.Root, "segmented-control-item", css.item)

/** 선택한 항목 뒤에 놓는 배경. 항목의 위치와 크기를 재서 따라간다. */
export function SegmentedControlIndicator(props: Omit<ComponentPropsWithRef<"span">, "ref">) {
  const indicator = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const node = indicator.current
    const group = node?.parentElement
    if (!node || !group) return
    const place = () => {
      const item = group.querySelector<HTMLElement>(
        '[data-slot="segmented-control-item"][data-checked]',
      )
      node.hidden = !item
      if (!item) return
      const { style } = node
      style.setProperty("--segmented-control-indicator-left", item.offsetLeft + "px")
      style.setProperty("--segmented-control-indicator-top", item.offsetTop + "px")
      style.setProperty("--segmented-control-indicator-width", item.offsetWidth + "px")
      style.setProperty("--segmented-control-indicator-height", item.offsetHeight + "px")
    }
    place()
    const resize = new ResizeObserver(place)
    resize.observe(group)
    const selection = new MutationObserver(place)
    selection.observe(group, { attributeFilter: ["data-checked"], childList: true, subtree: true })
    return () => {
      resize.disconnect()
      selection.disconnect()
    }
  }, [])

  return (
    <span
      data-slot="segmented-control-indicator"
      aria-hidden
      {...props}
      className={mergeClassName(css.indicator, props.className)}
      ref={indicator}
    />
  )
}
