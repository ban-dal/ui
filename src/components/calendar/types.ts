import type { ComponentPropsWithRef, ReactNode } from "react"

export type CalendarMode = "single" | "range"
export type CalendarRange = [start: string, end: string]
export type CalendarValue<Mode extends CalendarMode> =
  (Mode extends "range" ? CalendarRange : string) | null

/** Calendar와 DatePicker가 함께 쓰는 날짜 선택 속성이다. */
export interface CalendarOptions<Mode extends CalendarMode = "single"> {
  /** single은 날짜 하나, range는 시작일과 종료일을 선택합니다. */
  mode?: Mode
  /** 앱에서 관리하는 현재 날짜입니다. single은 YYYY-MM-DD, range는 [시작일, 종료일]이며 비우려면 null을 전달합니다. */
  value?: CalendarValue<Mode>
  /** 처음 선택해 둘 날짜입니다. */
  defaultValue?: CalendarValue<Mode>
  /** 새 값을 첫 번째 인자로 받습니다. range는 종료일까지 고른 뒤에 실행합니다. */
  onValueChange?: (value: CalendarValue<Mode>) => void
  /** 처음 표시할 달에 속한 날짜입니다. 생략하면 선택한 날짜나 오늘을 기준으로 합니다. */
  defaultMonth?: string
  /** 선택할 수 있는 가장 이른 날짜입니다. */
  min?: string
  /** 선택할 수 있는 가장 늦은 날짜입니다. */
  max?: string
  /** 휴무일처럼 선택할 수 없는 날짜이면 true를 반환합니다. */
  isDateUnavailable?: (date: string) => boolean
  /** 월과 요일의 표시 언어입니다. 기본값은 ko-KR입니다. */
  locale?: string
  /** 한 주를 시작할 요일입니다. 0은 일요일이며 생략하면 locale을 따릅니다. */
  weekStartsOn?: number
  /** 달마다 높이가 바뀌지 않도록 항상 6주를 표시합니다. */
  fixedWeeks?: boolean
  /** 사용자 조작을 막습니다. */
  disabled?: boolean
  /** 편집을 막고 내용을 확인할 수 있게 합니다. */
  readOnly?: boolean
}

type DivProps = Omit<ComponentPropsWithRef<"div">, "onChange" | "defaultValue" | "children">

export interface CalendarProps<Mode extends CalendarMode = "single">
  extends CalendarOptions<Mode>, DivProps {
  /** 기본 달력 대신 직접 조합한 부품입니다. */
  children?: ReactNode
}

export interface CalendarCell {
  date: string
  /** 이전 달이나 다음 달의 날짜인지 나타냅니다. */
  outside: boolean
}
export interface CalendarDayState extends CalendarCell {
  /** 월을 뺀 날짜 숫자입니다. */
  label: string
  selected: boolean
  disabled: boolean
}

export interface CalendarHeadingProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
  /** 제목을 바꿀 때 사용합니다. 현재 연월 문구가 담긴 label을 받습니다. */
  children?: (state: { label: string }) => ReactNode
}
export interface CalendarWeekdaysProps extends Omit<ComponentPropsWithRef<"thead">, "children"> {
  /** 요일마다 0부터 6까지의 순서를 받아 CalendarWeekday를 반환합니다. */
  children?: (index: number) => ReactNode
}
export interface CalendarWeekdayProps extends ComponentPropsWithRef<"th"> {
  /** 표시할 요일의 순서입니다. */
  index: number
}
export interface CalendarWeeksProps extends Omit<ComponentPropsWithRef<"tbody">, "children"> {
  /** 날짜마다 실행하며 CalendarDay를 반환합니다. */
  children?: (cell: CalendarCell) => ReactNode
}
export interface CalendarDayProps extends Omit<ComponentPropsWithRef<"td">, "children"> {
  /** 표시할 날짜입니다. */
  value: string
  /** 날짜 숫자 대신 표시할 내용입니다. */
  children?: ReactNode | ((day: CalendarDayState) => ReactNode)
}
