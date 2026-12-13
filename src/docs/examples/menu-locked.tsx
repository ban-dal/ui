import { useState } from "react"

import { Menu, MenuTrigger, MenuContent, MenuItem } from "../../index"
export default function Example() {
  const [action, setAction] = useState("")
  return (
    <>
      <>
        <Menu onAction={(v) => setAction(String(v))}>
          <MenuTrigger>일정 작업</MenuTrigger>
          <MenuContent>
            <MenuItem value="복제">복제</MenuItem>
            <MenuItem disabled value="보관">
              보관
            </MenuItem>
          </MenuContent>
        </Menu>
        <output>{action}</output>
      </>
    </>
  )
}
