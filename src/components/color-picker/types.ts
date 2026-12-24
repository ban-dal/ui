import type { ComponentPropsWithRef } from "react"

export interface ColorPickerProps extends Omit<
  ComponentPropsWithRef<"div">,
  "onChange" | "defaultValue"
> {
  /** 앱에서 관리하는 현재 색입니다. #rrggbb 형식이며 투명도가 있으면 #rrggbbaa입니다. */
  value?: string
  /** 처음 선택해 둘 색입니다. */
  defaultValue?: string
  /** 새 색을 첫 번째 인자로 받습니다. 드래그하는 동안에도 실행합니다. */
  onValueChange?: (value: string) => void
  /** 폼에 값을 제출할 때 쓰는 키입니다. */
  name?: string
  /** 사용자 조작을 막습니다. */
  disabled?: boolean
}

export interface ColorPickerSliderProps extends Omit<ComponentPropsWithRef<"div">, "onChange"> {
  /** hue는 색상, alpha는 투명도를 조절합니다. */
  channel?: "hue" | "alpha"
}

export interface ColorPickerSwatchItemProps extends ComponentPropsWithRef<"button"> {
  /** 누르면 선택할 색입니다. */
  value: string
}
