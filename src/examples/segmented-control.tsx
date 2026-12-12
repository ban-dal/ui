import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from "../index"
export default function Example() {
  return (
    <>
      <SegmentedControl aria-label="보기 단위" defaultValue="주">
        <SegmentedControlIndicator />
        {["일", "주", "월"].map((v) => (
          <SegmentedControlItem key={v} value={v}>
            {v}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </>
  )
}
