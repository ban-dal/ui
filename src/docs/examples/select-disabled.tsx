import { Select, SelectTrigger, SelectValue, SelectItem, SelectContent } from "../../index"
export default function Example() {
  return (
    <Select disabled defaultValue="design" name="team">
      <SelectTrigger aria-label="담당 팀">
        <SelectValue placeholder="팀 선택" />
      </SelectTrigger>
      <SelectContent sideOffset={8}>
        <SelectItem value="design">디자인</SelectItem>
        <SelectItem value="dev">개발</SelectItem>
      </SelectContent>
    </Select>
  )
}
