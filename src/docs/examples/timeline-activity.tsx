import { MessageSquare, Pencil } from "lucide-react"
import {
  Timeline,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTitle,
} from "../../index"

export default function Example() {
  return (
    <Timeline aria-label="문서 활동">
      <TimelineItem>
        <TimelineMarker>
          <MessageSquare />
        </TimelineMarker>
        <TimelineTitle>박서윤 님이 의견을 남겼습니다</TimelineTitle>
        <TimelineDescription>버튼 문구를 “저장”으로 줄이면 어떨까요?</TimelineDescription>
      </TimelineItem>
      <TimelineItem>
        <TimelineMarker>
          <Pencil />
        </TimelineMarker>
        <TimelineTitle>김도현 님이 제목을 바꿨습니다</TimelineTitle>
        <TimelineDescription>디자인 리뷰 → 10월 디자인 리뷰</TimelineDescription>
      </TimelineItem>
    </Timeline>
  )
}
