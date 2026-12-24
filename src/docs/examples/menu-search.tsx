import { useState } from "react"
import {
  Menu,
  MenuContent,
  MenuEmpty,
  MenuFilterProvider,
  MenuInput,
  MenuItem,
  MenuList,
  MenuTrigger,
} from "../../index"

const people = ["김도현", "박서윤", "이하린", "최지호", "한유진"]

export default function Example() {
  const [owner, setOwner] = useState("")
  return (
    <>
      <MenuFilterProvider>
        <Menu>
          <MenuTrigger>담당자 지정</MenuTrigger>
          <MenuContent>
            <MenuInput aria-label="이름 검색" placeholder="이름 검색" />
            <MenuEmpty>일치하는 사람이 없습니다.</MenuEmpty>
            <MenuList>
              {people.map((name) => (
                <MenuItem key={name} onClick={() => setOwner(name)}>
                  {name}
                </MenuItem>
              ))}
            </MenuList>
          </MenuContent>
        </Menu>
      </MenuFilterProvider>
      <output>{owner}</output>
    </>
  )
}
