import { useState } from "react"
import { DataTable, type DataTableColumn, type DataTableSelection, type TableProps } from "../index"

const orders = [
  { id: "1048", customer: "김서윤", amount: 128000, status: "결제 완료" },
  { id: "1047", customer: "박도현", amount: 46000, status: "입금 대기" },
  { id: "1046", customer: "이하린", amount: 215000, status: "주문 취소" },
  { id: "1045", customer: "최지호", amount: 89500, status: "결제 완료" },
  { id: "1044", customer: "한지우", amount: 72000, status: "입금 대기" },
  { id: "1043", customer: "김민재", amount: 34000, status: "결제 완료" },
  { id: "1042", customer: "이하린", amount: 99000, status: "결제 완료" },
  { id: "1041", customer: "정유진", amount: 156000, status: "주문 취소" },
]

type Order = (typeof orders)[number]

const columns: DataTableColumn<Order>[] = [
  { accessorKey: "customer", header: "고객명" },
  {
    accessorKey: "amount",
    header: "결제 금액",
    meta: { align: "end" },
    cell: ({ row }) => row.original.amount.toLocaleString("ko-KR") + "원",
  },
  {
    accessorKey: "id",
    header: "주문 번호",
    enableSorting: false,
    cell: ({ row }) => "#ORD-" + row.original.id,
  },
  {
    accessorKey: "status",
    header: "상태",
    enableSorting: false,
    cell: ({ row }) => {
      const status = row.original.status
      const color =
        status === "결제 완료"
          ? "bg-success-subtle text-success"
          : status === "입금 대기"
            ? "bg-warning-subtle text-warning"
            : "text-muted"
      return <span className={"rounded-md px-2 py-1 " + color}>{status}</span>
    },
  },
]

export default function Example(props: Pick<TableProps, "variant" | "size" | "striped">) {
  const [selected, setSelected] = useState<DataTableSelection>({})
  return (
    <DataTable
      {...props}
      aria-label="주문 내역"
      data={orders}
      columns={columns}
      getRowId={(order) => order.id}
      selection={{ value: selected, onChange: setSelected }}
      initialPageSize={4}
    />
  )
}
