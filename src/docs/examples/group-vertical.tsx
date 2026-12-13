import { Input, Group } from "../../index"
export default function Example() {
  return (
    <Group orientation="vertical" aria-label="주소">
      <Input aria-label="기본 주소" placeholder="기본 주소" />
      <Input aria-label="상세 주소" placeholder="상세 주소" />
    </Group>
  )
}
