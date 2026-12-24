import { useState } from "react"
import { ArrowDown, ArrowUp, Check, Minus } from "lucide-react"
import { Button, Checkbox, CheckboxIndicator, Table, type TableProps } from "../index"

const orders = [
  { id: "1048", customer: "김서윤", status: "결제 완료", amount: 128000 },
  { id: "1047", customer: "박도현", status: "입금 대기", amount: 46000 },
  { id: "1046", customer: "이하린", status: "주문 취소", amount: 215000 },
  { id: "1045", customer: "최지호", status: "결제 완료", amount: 89500 },
]

export default function Example(props: Pick<TableProps, "variant" | "size" | "striped">) {
  const [selected, setSelected] = useState<string[]>([])
  const [ascending, setAscending] = useState(false)
  const all = selected.length === orders.length
  const Arrow = ascending ? ArrowUp : ArrowDown
  const sorted = [...orders].sort((a, b) => (ascending ? a.amount - b.amount : b.amount - a.amount))

  return (
    <Table
      {...props}
      aria-label="주문 내역"
      className="whitespace-nowrap max-sm:[&_:is(th,td)]:px-2"
    >
      <thead>
        <tr>
          <th scope="col" className="w-10">
            <Checkbox
              className="flex"
              aria-label="전체 주문 선택"
              checked={all}
              indeterminate={selected.length > 0 && !all}
              onCheckedChange={(checked) => setSelected(checked ? orders.map((o) => o.id) : [])}
            >
              <CheckboxIndicator>
                {all ? <Check aria-hidden size={16} /> : <Minus aria-hidden size={16} />}
              </CheckboxIndicator>
            </Checkbox>
          </th>
          <th scope="col">주문 번호</th>
          <th scope="col" aria-sort={ascending ? "ascending" : "descending"} className="text-end">
            <Button variant="ghost" size="sm" onClick={() => setAscending(!ascending)}>
              결제 금액 <Arrow aria-hidden size={14} />
            </Button>
          </th>
          <th scope="col">고객명</th>
          <th scope="col">상태</th>
        </tr>
      </thead>
      <tbody>
        {sorted.map(({ id, customer, status, amount }) => (
          <tr key={id} data-selected={selected.includes(id)}>
            <td>
              <Checkbox
                className="flex"
                aria-label={id + " 주문 선택"}
                checked={selected.includes(id)}
                onCheckedChange={(checked) =>
                  setSelected((prev) =>
                    checked ? [...prev, id] : prev.filter((value) => value !== id),
                  )
                }
              >
                <CheckboxIndicator>
                  <Check aria-hidden size={16} />
                </CheckboxIndicator>
              </Checkbox>
            </td>
            <th scope="row">#ORD-{id}</th>
            <td className="text-end">{amount.toLocaleString("ko-KR")}원</td>
            <td>{customer}</td>
            <td>
              <span
                className={
                  status === "결제 완료"
                    ? "rounded-md bg-success-subtle px-2 py-1 text-success"
                    : status === "입금 대기"
                      ? "rounded-md bg-warning-subtle px-2 py-1 text-warning"
                      : "text-muted"
                }
              >
                {status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}
