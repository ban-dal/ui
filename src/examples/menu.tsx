import { useState } from "react"

import { Menu, MenuTrigger, MenuContent, MenuItem } from "../index"
export default function Example() {
  const [action, setAction] = useState("")
  return (
    <>
      <Menu>
        <MenuTrigger>일정 작업</MenuTrigger>
        <MenuContent>
          <MenuItem onClick={() => setAction("복제")}>복제</MenuItem>
          <MenuItem onClick={() => setAction("보관")}>보관</MenuItem>
        </MenuContent>
      </Menu>
      <output>{action}</output>
    </>
  )
}
