import type { ColumnDef, OnChangeFn, RowData, RowSelectionState } from "@tanstack/react-table"
import type { TableSize, TableVariant } from "../table"
import type { features } from "./features"

export type DataTableColumn<T extends RowData> = ColumnDef<typeof features, T>
export type DataTableSelection = RowSelectionState
export type DataTableSelectionControl = {
  value: DataTableSelection
  onChange: OnChangeFn<DataTableSelection>
}

export interface DataTableProps<T extends RowData> {
  data: readonly T[]
  columns: readonly DataTableColumn<T>[]
  getRowId: (row: T) => string
  "aria-label": string
  selection?: DataTableSelectionControl
  initialPageSize?: number
  searchable?: boolean
  emptyMessage?: string
  variant?: TableVariant
  size?: TableSize
  striped?: boolean
  className?: string
}
