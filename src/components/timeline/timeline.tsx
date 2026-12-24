import type { ComponentPropsWithRef } from "react"
import { mergeClassName } from "../shared/class-name"
import { timelineStyles as css } from "./styles"
import type { TimelineItemProps } from "./types"

/** 순서가 있는 기록. 시간순이나 진행 단계를 표시한다. */
export function Timeline({ className, ...props }: ComponentPropsWithRef<"ol">) {
  return <ol data-slot="timeline" {...props} className={mergeClassName(css.root, className)} />
}

export function TimelineItem({ status, ...props }: TimelineItemProps) {
  return (
    <li
      data-slot="timeline-item"
      data-status={status}
      aria-current={status === "current" ? "step" : undefined}
      {...props}
      className={mergeClassName(css.item, props.className)}
    />
  )
}

/** 항목의 표식. 아이콘을 넣지 않으면 점으로 표시한다. */
export function TimelineMarker(props: ComponentPropsWithRef<"span">) {
  return (
    <span
      data-slot="timeline-marker"
      aria-hidden
      {...props}
      className={mergeClassName(css.marker, props.className)}
    />
  )
}

export function TimelineTitle(props: ComponentPropsWithRef<"p">) {
  return (
    <p
      data-slot="timeline-title"
      {...props}
      className={mergeClassName(css.title, props.className)}
    />
  )
}

export function TimelineTime(props: ComponentPropsWithRef<"time">) {
  return (
    <time
      data-slot="timeline-time"
      {...props}
      className={mergeClassName(css.detail, props.className)}
    />
  )
}

export function TimelineDescription(props: ComponentPropsWithRef<"p">) {
  return (
    <p
      data-slot="timeline-description"
      {...props}
      className={mergeClassName(css.detail, props.className)}
    />
  )
}
