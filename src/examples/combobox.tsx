import { Combobox } from "../index"
export default function Example() {
  return (
    <>
      <Combobox
        aria-label="지역"
        placeholder="지역 검색"
        clearable
        options={["서울", "부산", "인천", "대전", "제주"].map((label) => ({ label, value: label }))}
      />
    </>
  )
}
