import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverTitle,
  PopoverDescription,
  PopoverClose,
} from "../../index"
export default function Example() {
  return (
    <>
      <Popover>
        <PopoverTrigger>참여자 보기</PopoverTrigger>
        <PopoverContent side="top" sideOffset={12}>
          <PopoverTitle>참여자 2명</PopoverTitle>
          <PopoverDescription>김도현 · 박서윤</PopoverDescription>
          <PopoverClose>닫기</PopoverClose>
        </PopoverContent>
      </Popover>
    </>
  )
}
