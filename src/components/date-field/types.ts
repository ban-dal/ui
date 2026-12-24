import type { DatePickerProps } from "../date-picker"

export interface DateFieldProps extends Omit<DatePickerProps, "children" | "mode"> {
  /** 날짜 입력창의 접근 가능한 이름입니다. */
  label: string
}
