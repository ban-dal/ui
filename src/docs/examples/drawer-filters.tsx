import {
  Drawer,
  Switch,
  SwitchThumb,
  DrawerTrigger,
  DrawerBackdrop,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from "../../index"
export default function Example() {
  return (
    <>
      <Drawer>
        <DrawerTrigger>필터</DrawerTrigger>
        <DrawerBackdrop />
        <DrawerContent>
          <DrawerTitle>일정 필터</DrawerTitle>
          <DrawerDescription>표시할 일정을 선택하세요.</DrawerDescription>
          <label data-slot="label">
            <Switch>
              <SwitchThumb />
            </Switch>
            내 일정만 표시
          </label>
          <DrawerClose>닫기</DrawerClose>
        </DrawerContent>
      </Drawer>
    </>
  )
}
