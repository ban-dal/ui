import { expect, test } from "vitest"
import { userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import TableExample from "../../examples/table"

test("keyboard sorting preserves selected orders and the partial selection state", async () => {
  const screen = await render(<TableExample />)
  const table = screen.getByRole("table", { name: "주문 내역" })
  const all = table.getByRole("checkbox", { name: "전체 주문 선택" })
  const sort = table.getByRole("button", { name: "결제 금액" })
  const order = table.getByRole("checkbox", { name: "1046 주문 선택" })

  await userEvent.tab()
  await expect.element(screen.getByRole("region", { name: "주문 내역" })).toHaveFocus()
  await userEvent.tab()
  await expect.element(all).toHaveFocus()
  await userEvent.tab()
  await expect.element(sort).toHaveFocus()
  await userEvent.tab()
  await expect.element(order).toHaveFocus()
  await userEvent.keyboard(" ")
  await expect.element(all).toHaveAttribute("aria-checked", "mixed")
  await userEvent.tab({ shift: true })
  await userEvent.keyboard("{Enter}")
  await expect.element(sort).toHaveFocus()
  await expect
    .element(table.getByRole("columnheader", { name: "결제 금액" }))
    .toHaveAttribute("aria-sort", "ascending")
  await expect.element(table.getByRole("rowheader").last()).toHaveTextContent("#ORD-1046")
  await expect.element(order).toBeChecked()
  await userEvent.tab({ shift: true })
  await userEvent.keyboard(" ")
  await expect.element(all).toBeChecked()
  await userEvent.keyboard(" ")
  await expect.element(order).not.toBeChecked()
})
