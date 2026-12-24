import { useState } from "react"
import {
  Pagination,
  PaginationItem,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from "../../index"

export default function Example() {
  const [page, setPage] = useState(1)
  return (
    <Pagination pageCount={5} page={page} onPageChange={setPage}>
      <PaginationList>
        <PaginationItem>
          <PaginationPrevious />
        </PaginationItem>
        <PaginationItem className="px-2 tabular-nums">{page} / 5</PaginationItem>
        <PaginationItem>
          <PaginationNext />
        </PaginationItem>
      </PaginationList>
    </Pagination>
  )
}
