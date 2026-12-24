import { Tabs, TabsList, TabsTab, TabsPanel } from "../../index"
export default function Example() {
  return (
    <>
      <Tabs defaultValue="a">
        <TabsList aria-label="일정" activateOnFocus={false}>
          <TabsTab value="a">예정</TabsTab>
          <TabsTab value="b">완료</TabsTab>
        </TabsList>
        <TabsPanel value="a">오후 2시 · 디자인 리뷰</TabsPanel>
        <TabsPanel value="b">오전 10시 · 팀 미팅</TabsPanel>
      </Tabs>
    </>
  )
}
