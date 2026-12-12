import {
  Select,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "../index"
export default function Example() {
  return (
    <>
      <Select defaultValue="30">
        <SelectLabel>진행 시간</SelectLabel>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {["15", "30", "45", "60"].map((v) => (
            <SelectItem key={v} value={v}>
              {v}분
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  )
}
