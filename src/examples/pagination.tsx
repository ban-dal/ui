import { useState } from "react"
import { Pagination } from "../index"

export default function Example() {
  const [page, setPage] = useState(3)
  return (
    <>
      <Pagination
        aria-label="주문 목록 쪽 이동"
        pageCount={12}
        page={page}
        onPageChange={setPage}
      />
      <output>전체 12쪽 중 {page}쪽</output>
    </>
  )
}
