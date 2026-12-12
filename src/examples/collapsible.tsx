import { Collapsible, CollapsibleTrigger, CollapsiblePanel } from "../index"
export default function Example() {
  return (
    <>
      <Collapsible>
        <CollapsibleTrigger>위치 보기</CollapsibleTrigger>
        <CollapsiblePanel>본관 3층 회의실</CollapsiblePanel>
      </Collapsible>
    </>
  )
}
