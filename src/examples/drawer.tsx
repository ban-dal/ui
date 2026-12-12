import {
  Drawer,
  DrawerTrigger,
  DrawerBackdrop,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from "../index"
export default function Example() {
  return (
    <>
      <Drawer>
        <DrawerTrigger>일정 보기</DrawerTrigger>
        <DrawerBackdrop />
        <DrawerContent>
          <DrawerTitle>디자인 리뷰</DrawerTitle>
          <DrawerDescription>수요일 오후 2시 · 회의실 A</DrawerDescription>
          <DrawerClose>닫기</DrawerClose>
        </DrawerContent>
      </Drawer>
    </>
  )
}
