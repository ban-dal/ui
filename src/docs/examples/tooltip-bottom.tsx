import { Archive, Copy, Link2, Share2, Star } from "lucide-react"
import { Tooltip, TooltipTrigger, TooltipContent } from "../../index"

const actions = [
  { label: "즐겨찾기", Icon: Star },
  { label: "링크 복사", Icon: Link2 },
  { label: "공유하기", Icon: Share2 },
  { label: "사본 만들기", Icon: Copy },
  { label: "보관", Icon: Archive },
]

export default function Example() {
  return (
    <div role="group" aria-label="일정 작업" style={{ display: "flex", gap: 4 }}>
      {actions.map(({ label, Icon }) => (
        <Tooltip key={label} delay={350} closeDelay={80}>
          <TooltipTrigger aria-label={label}>
            <Icon aria-hidden />
          </TooltipTrigger>
          <TooltipContent side="bottom" sideOffset={8}>
            {label}
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}
