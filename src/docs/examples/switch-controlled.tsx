import { useState } from "react"

import { Switch, SwitchThumb } from "../../index"
export default function Example() {
  const [enabled, setEnabled] = useState(false)
  return (
    <>
      <label data-slot="label">
        <Switch checked={enabled} onCheckedChange={setEnabled}>
          <SwitchThumb />
        </Switch>
        메일 알림
      </label>
      <output>{enabled ? "수신 중" : "수신 중지"}</output>
    </>
  )
}
