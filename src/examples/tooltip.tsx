import { Star } from "lucide-react"
import { Tooltip, TooltipTrigger, TooltipContent } from "../index"
export default function Example() {
  return (
    <>
      <Tooltip>
        <TooltipTrigger aria-label="즐겨찾기">
          <Star aria-hidden />
        </TooltipTrigger>
        <TooltipContent>즐겨찾기</TooltipContent>
      </Tooltip>
    </>
  )
}
