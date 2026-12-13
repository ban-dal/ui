import { useTable, type RowData } from "@tanstack/react-table"
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Check,
  ChevronLeft,
  ChevronRight,
  Minus,
  Search,
} from "lucide-react"
import { Checkbox, CheckboxIndicator } from "@ui-sdk/react/checkbox"
import { Button } from "../button"
import { Input } from "../input"
import { Table } from "../table"
import { features } from "./features"
import { dataTableStyles as styles } from "./styles"
import type { DataTableProps } from "./types"

export function DataTable<T extends RowData>({
  data,
  columns,
  getRowId,
  "aria-label": label,
  selection,
  initialPageSize = 10,
  searchable = true,
  emptyMessage = "표시할 데이터가 없습니다.",
  variant,
  size,
  striped,
  className,
}: DataTableProps<T>) {
  const selectable = Boolean(selection)
  const table = useTable({
    features,
    columns,
    data,
    getRowId,
    enableMultiSort: false,
    globalFilterFn: "includesString",
    initialState: { pagination: { pageIndex: 0, pageSize: Math.max(1, initialPageSize) } },
    ...(selection && {
      state: { rowSelection: selection.value },
      onRowSelectionChange: selection.onChange,
    }),
  })
  const { rows } = table.getRowModel()
  const groups = table.getHeaderGroups()
  const filter = table.state.globalFilter ?? ""
  const count = table.getRowCount()
  const all = table.getIsAllPageRowsSelected()
  const mixed = !all && table.getIsSomePageRowsSelected()
  const pages = table.getPageCount()

  return (
    <div className={[styles.root, className].filter(Boolean).join(" ")}>
      {(searchable || selectable) && (
        <div className={styles.toolbar}>
          {searchable && (
            <Input
              className={styles.search}
              size="sm"
              type="search"
              aria-label={label + " 검색"}
              placeholder="검색"
              startAddon={<Search size={16} aria-hidden />}
              clearable
              clearLabel="검색어 지우기"
              value={filter}
              onValueChange={(value) => {
                table.setGlobalFilter(value)
                table.setPageIndex(0)
              }}
            />
          )}
          {selection && <span role="status">{Object.keys(selection.value).length}개 선택</span>}
        </div>
      )}
      <Table
        aria-label={label}
        className={styles.table}
        variant={variant}
        size={size}
        striped={striped}
      >
        <thead>
          {groups.map((group, index) => (
            <tr key={group.id}>
              {selectable && index === 0 && (
                <th scope="col" rowSpan={groups.length} className={styles.selection}>
                  <Checkbox
                    aria-label="현재 페이지 전체 선택"
                    disabled={!rows.length}
                    checked={mixed ? "indeterminate" : all}
                    onCheckedChange={(checked) => table.toggleAllPageRowsSelected(checked === true)}
                  >
                    <CheckboxIndicator>
                      {mixed ? <Minus aria-hidden size={16} /> : <Check aria-hidden size={16} />}
                    </CheckboxIndicator>
                  </Checkbox>
                </th>
              )}
              {group.headers.map((header) => {
                const column = header.column
                const sortable = column.getCanSort() && !header.isPlaceholder
                const sorted = sortable && column.getIsSorted()
                const Icon =
                  sorted === "asc" ? ArrowUp : sorted === "desc" ? ArrowDown : ArrowUpDown
                return (
                  <th
                    key={header.id}
                    scope={header.colSpan > 1 ? "colgroup" : "col"}
                    colSpan={header.colSpan}
                    data-align={column.columnDef.meta?.align}
                    data-sortable={sortable || undefined}
                    aria-sort={
                      sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : undefined
                    }
                  >
                    {header.isPlaceholder ? null : sortable ? (
                      <Button
                        size="sm"
                        variant="ghost"
                        loadingText=""
                        onClick={() => column.toggleSorting()}
                      >
                        <table.FlexRender header={header} />
                        <Icon size={14} aria-hidden />
                      </Button>
                    ) : (
                      <table.FlexRender header={header} />
                    )}
                  </th>
                )
              })}
            </tr>
          ))}
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} data-selected={row.getIsSelected()}>
              {selectable && (
                <td className={styles.selection}>
                  <Checkbox
                    aria-label={row.id + " 선택"}
                    checked={row.getIsSelected()}
                    onCheckedChange={(checked) => row.toggleSelected(checked === true)}
                  >
                    <CheckboxIndicator>
                      <Check aria-hidden size={16} />
                    </CheckboxIndicator>
                  </Checkbox>
                </td>
              )}
              {row.getAllCells().map((cell) => (
                <td key={cell.id} data-align={cell.column.columnDef.meta?.align}>
                  <table.FlexRender cell={cell} />
                </td>
              ))}
            </tr>
          ))}
          {!rows.length && (
            <tr>
              <td
                className={styles.empty}
                colSpan={table.getAllLeafColumns().length + Number(selectable)}
              >
                {filter ? "검색 결과가 없습니다." : emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </Table>
      <div className={styles.footer}>
        <span role="status">
          {count}개 항목
          {pages > 0 && ` · ${table.state.pagination.pageIndex + 1} / ${pages} 페이지`}
        </span>
        <div className={styles.pages}>
          <Button
            aria-label="이전 페이지"
            loadingText=""
            focusableWhenDisabled
            size="sm"
            variant="outline"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
          >
            <ChevronLeft size={16} aria-hidden />
          </Button>
          <Button
            aria-label="다음 페이지"
            loadingText=""
            focusableWhenDisabled
            size="sm"
            variant="outline"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
          >
            <ChevronRight size={16} aria-hidden />
          </Button>
        </div>
      </div>
    </div>
  )
}
