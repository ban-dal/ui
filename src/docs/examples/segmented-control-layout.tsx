import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from "../../index"
export default function Example() {
  return (
    <>
      <SegmentedControl aria-label="표시 방식" defaultValue="목록">
        <SegmentedControlIndicator />
        {["목록", "격자"].map((v) => (
          <SegmentedControlItem key={v} value={v}>
            {v}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </>
  )
}
