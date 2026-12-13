import { useState } from "react"

import { Select, SelectTrigger, SelectValue, SelectItem, SelectContent, Button } from "../../index"
export default function Example() {
  const [team, setTeam] = useState("")
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setTeam(String(new FormData(e.currentTarget).get("team")))
      }}
    >
      <Select defaultValue="dev" name="team" placeholder="팀 선택">
        <SelectTrigger aria-label="담당 팀">
          <SelectValue />
        </SelectTrigger>
        <SelectContent sideOffset={8}>
          <SelectItem value="design">디자인</SelectItem>
          <SelectItem value="dev">개발</SelectItem>
        </SelectContent>
      </Select>
      <Button type="submit">확인</Button>
      <output>{team}</output>
    </form>
  )
}
