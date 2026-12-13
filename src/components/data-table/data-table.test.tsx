import { expect, test } from "vitest"
import { userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import DataTableExample from "../../examples/data-table"

test("page selection follows order IDs through keyboard sorting and page changes", async () => {
  const screen = await render(<DataTableExample />)
  const table = screen.getByRole("table", { name: "주문 내역" })
  const all = table.getByRole("checkbox", { name: "현재 페이지 전체 선택" })
  await all.click()
  await expect.element(screen.getByText("4개 선택")).toBeVisible()
  await screen.getByRole("button", { name: "다음 페이지" }).click()
  await expect.element(all).not.toBeChecked()
  await expect.element(table.getByRole("checkbox", { name: "1043 선택" })).not.toBeChecked()
  const amount = table.getByRole("button", { name: "결제 금액" })
  amount.element().focus()
  await userEvent.keyboard("{Enter}")
  await expect.element(amount).toHaveFocus()
  await expect
    .element(table.getByRole("columnheader", { name: "결제 금액" }))
    .toHaveAttribute("aria-sort", "descending")
  await expect.element(table.getByRole("row").nth(1)).toHaveTextContent("215,000원")
  await expect.element(all).toHaveAttribute("aria-checked", "mixed")
  await expect.element(table.getByRole("checkbox", { name: "1046 선택" })).toBeChecked()
  await expect.element(table.getByRole("checkbox", { name: "1041 선택" })).not.toBeChecked()
})

test("search resets pagination, limits select all and recovers from no results", async () => {
  const screen = await render(<DataTableExample />)
  const search = screen.getByRole("searchbox", { name: "주문 내역 검색" })
  const next = screen.getByRole("button", { name: "다음 페이지" })
  next.element().focus()
  await userEvent.keyboard("{Enter}")
  await expect.element(next).toHaveFocus()
  await expect.element(next).toBeDisabled()
  await search.fill("이하린")
  await expect.element(next).toBeDisabled()
  await expect.element(screen.getByText("2개 항목 · 1 / 1 페이지")).toBeVisible()
  await screen.getByRole("checkbox", { name: "현재 페이지 전체 선택" }).click()
  await expect.element(screen.getByText("2개 선택")).toBeVisible()
  await search.fill("없는 주문")
  await expect.element(screen.getByText("검색 결과가 없습니다.")).toBeVisible()
  await screen.getByRole("button", { name: "검색어 지우기" }).click()
  await expect.element(next).toBeEnabled()
  await expect.element(screen.getByRole("checkbox", { name: "1046 선택" })).toBeChecked()
  await next.click()
  await expect.element(screen.getByRole("checkbox", { name: "1042 선택" })).toBeChecked()
})
