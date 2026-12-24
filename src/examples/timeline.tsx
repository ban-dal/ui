import { Timeline, TimelineItem, TimelineMarker, TimelineTime, TimelineTitle } from "../index"

export default function Example() {
  return (
    <Timeline aria-label="배송 현황">
      <TimelineItem status="complete">
        <TimelineMarker />
        <TimelineTitle>결제 완료</TimelineTitle>
        <TimelineTime dateTime="2026-12-14T10:20">12월 14일 오전 10:20</TimelineTime>
      </TimelineItem>
      <TimelineItem status="current">
        <TimelineMarker />
        <TimelineTitle>배송 중</TimelineTitle>
        <TimelineTime dateTime="2026-12-16T08:05">12월 16일 오전 8:05</TimelineTime>
      </TimelineItem>
      <TimelineItem status="upcoming">
        <TimelineMarker />
        <TimelineTitle>배송 완료</TimelineTitle>
        <TimelineTime dateTime="2026-12-17">12월 17일 예정</TimelineTime>
      </TimelineItem>
    </Timeline>
  )
}
