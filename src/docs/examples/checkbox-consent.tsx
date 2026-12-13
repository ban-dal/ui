import { useState } from "react"
import { Check } from "lucide-react"
import { Checkbox, CheckboxIndicator, Button } from "../../index"
export default function Example() {
  const [done, setDone] = useState(false)
  const [yes, setYes] = useState(false)
  return (
    <>
      <label data-slot="label">
        <Checkbox
          checked={yes}
          onCheckedChange={(v) => {
            setYes(v === true)
            setDone(false)
          }}
        >
          <CheckboxIndicator>
            <Check size={16} aria-hidden />
          </CheckboxIndicator>
        </Checkbox>
        이용 약관 동의
      </label>
      <Button disabled={!yes} onClick={() => setDone(true)}>
        계속
      </Button>
      <output>{done ? "동의 완료" : ""}</output>
    </>
  )
}
