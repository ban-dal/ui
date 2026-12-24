import type { Popover } from "@base-ui/react/popover"
import type { ComponentProps, ComponentPropsWithRef, ReactNode } from "react"
import type { CalendarMode, CalendarOptions } from "../calendar/types"
import type { DateInputProps } from "../date-input/types"
import type { PlacementProps } from "../shared/placement"

export interface DatePickerProps<Mode extends CalendarMode = "single">
  extends
    CalendarOptions<Mode>,
    Omit<ComponentPropsWithRef<"div">, "onChange" | "defaultValue" | "children"> {
  /** 폼에 값을 제출할 때 쓰는 키입니다. range는 같은 이름으로 시작일과 종료일을 차례로 제출합니다. */
  name?: string
  /** 폼 제출에 필요한 입력으로 지정합니다. */
  required?: boolean
  /** 앱에서 관리하는 달력의 열림 상태입니다. */
  open?: boolean
  /** 달력을 열린 상태로 시작합니다. */
  defaultOpen?: boolean
  /** 달력이 열리거나 닫힐 때 새 상태를 받습니다. */
  onOpenChange?: (open: boolean) => void
  /** 날짜 입력창과 달력을 구성하는 부품입니다. */
  children: ReactNode
}

export interface DatePickerInputProps extends Omit<
  DateInputProps,
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "min"
  | "max"
  | "isDateUnavailable"
  | "locale"
  | "name"
  | "required"
  | "disabled"
  | "readOnly"
> {
  /** range에서 종료일을 입력받을 때 지정합니다. */
  end?: boolean
}

export interface DatePickerContentProps
  extends PlacementProps, ComponentProps<typeof Popover.Popup> {}
