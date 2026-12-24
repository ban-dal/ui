import type { ComponentPropsWithRef } from "react"

export interface DateInputProps extends Omit<
  ComponentPropsWithRef<"div">,
  "onChange" | "defaultValue"
> {
  /** 앱에서 관리하는 현재 날짜입니다. YYYY-MM-DD 형식이며 비우려면 null을 전달합니다. */
  value?: string | null
  /** 처음 표시할 날짜입니다. */
  defaultValue?: string | null
  /** 연·월·일이 모두 채워지면 날짜를, 일부를 지우면 null을 받습니다. */
  onValueChange?: (value: string | null) => void
  /** 선택할 수 있는 가장 이른 날짜입니다. 벗어난 값은 오류로 표시합니다. */
  min?: string
  /** 선택할 수 있는 가장 늦은 날짜입니다. 벗어난 값은 오류로 표시합니다. */
  max?: string
  /** 휴무일처럼 고를 수 없는 날짜이면 true를 반환합니다. 입력한 값은 오류로 표시합니다. */
  isDateUnavailable?: (date: string) => boolean
  /** 날짜의 표시 순서와 구분 기호를 정합니다. 기본값은 ko-KR입니다. */
  locale?: string
  /** 폼에 값을 제출할 때 쓰는 키입니다. */
  name?: string
  /** 바깥에 있는 폼과 연결할 때 지정하는 폼의 ID입니다. */
  form?: string
  /** 폼 제출에 필요한 입력으로 지정합니다. */
  required?: boolean
  /** 사용자 조작을 막습니다. */
  disabled?: boolean
  /** 편집을 막고 내용을 확인할 수 있게 합니다. */
  readOnly?: boolean
}
