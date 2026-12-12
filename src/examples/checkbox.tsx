import { Check } from "lucide-react"
import { Checkbox, CheckboxIndicator } from "../index"
export default function Example() {
  return (
    <>
      <label data-slot="label">
        <Checkbox>
          <CheckboxIndicator>
            <Check aria-hidden size={16} />
          </CheckboxIndicator>
        </Checkbox>
        일정 초대 메일 받기
      </label>
    </>
  )
}
