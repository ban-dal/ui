import { Star } from "lucide-react"
import { Toggle, ToggleIcon } from "../index"
export default function Example() {
  return (
    <>
      <Toggle aria-label="즐겨찾기">
        <ToggleIcon variant="fill">
          <Star aria-hidden />
        </ToggleIcon>
      </Toggle>
    </>
  )
}
