import { CalendarPlus, FileText, Settings, UserPlus } from "lucide-react"
import { useState } from "react"
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "../index"

const commands = [
  { label: "일정 만들기", Icon: CalendarPlus, shortcut: "C" },
  { label: "참여자 초대", Icon: UserPlus, shortcut: "I" },
  { label: "회의록 열기", Icon: FileText, shortcut: "D" },
  { label: "알림 설정", Icon: Settings, shortcut: "S" },
]
type Item = (typeof commands)[number]

export default function Example() {
  const [last, setLast] = useState("")
  return (
    <>
      <Command items={commands} itemToString={(command) => command.label}>
        <CommandInput aria-label="명령 검색" placeholder="명령 검색" />
        <CommandEmpty>일치하는 명령이 없습니다.</CommandEmpty>
        <CommandList>
          {({ label, Icon, shortcut }: Item) => (
            <CommandItem key={label} value={label} onClick={() => setLast(label)}>
              <Icon aria-hidden />
              {label}
              <CommandShortcut>{shortcut}</CommandShortcut>
            </CommandItem>
          )}
        </CommandList>
      </Command>
      <output>{last && last + " 실행"}</output>
    </>
  )
}
