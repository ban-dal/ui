import { Input } from "../../index"
export default function Example() {
  return (
    <Input
      aria-label="문서 검색"
      type="search"
      defaultValue="회의록"
      clearable
      clearLabel="검색어 지우기"
    />
  )
}
