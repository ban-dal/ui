import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectItem,
  SelectContent,
  SelectClear,
} from "../../index"
export default function Example() {
  return (
    <Select defaultValue="dev" name="team">
      <SelectTrigger aria-label="담당 팀">
        <SelectValue placeholder="팀 선택" />
      </SelectTrigger>
      <SelectClear aria-label="팀 지우기">지우기</SelectClear>
      <SelectContent sideOffset={8}>
        <SelectItem value="design">디자인</SelectItem>
        <SelectItem value="dev">개발</SelectItem>
      </SelectContent>
    </Select>
  )
}
