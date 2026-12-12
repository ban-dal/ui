import { Combobox } from "../index"
export default function Example() {
  return (
    <>
      <Combobox
        aria-label="지역"
        placeholder="지역 검색"
        clearable
        clearLabel="지역 지우기"
        triggerLabel="지역 목록"
        emptyMessage="일치하는 지역이 없습니다."
        options={["서울", "부산", "인천", "대전", "제주"].map((label) => ({ label, value: label }))}
      />
    </>
  )
}
