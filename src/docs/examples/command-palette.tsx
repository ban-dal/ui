import { useState } from "react"
import {
  Command,
  CommandCollection,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  Dialog,
  DialogBackdrop,
  DialogContent,
  DialogTrigger,
} from "../../index"

const groups = [
  { label: "이동", items: ["오늘 일정", "이번 주", "보관함"] },
  { label: "작업", items: ["일정 만들기", "참여자 초대"] },
]

export default function Example() {
  const [open, setOpen] = useState(false)
  const [last, setLast] = useState("")
  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger>명령 열기</DialogTrigger>
        <DialogBackdrop />
        <DialogContent aria-label="명령 팔레트" className="w-fit p-0">
          <Command items={groups} className="border-0">
            <CommandInput aria-label="명령 검색" placeholder="명령 검색" />
            <CommandEmpty>일치하는 명령이 없습니다.</CommandEmpty>
            <CommandList>
              {(group: (typeof groups)[number]) => (
                <CommandGroup key={group.label} items={group.items}>
                  <CommandGroupLabel>{group.label}</CommandGroupLabel>
                  <CommandCollection>
                    {(item: string) => (
                      <CommandItem
                        key={item}
                        value={item}
                        onClick={() => {
                          setLast(item)
                          setOpen(false)
                        }}
                      >
                        {item}
                      </CommandItem>
                    )}
                  </CommandCollection>
                </CommandGroup>
              )}
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
      <output>{last}</output>
    </>
  )
}
