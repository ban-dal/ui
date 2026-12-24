import type { ComponentPropsWithRef, ReactNode } from "react"
import type { Rejection } from "./files"

export type FileRejection = Rejection

export interface FileInputProps extends Omit<
  ComponentPropsWithRef<"div">,
  "onChange" | "defaultValue"
> {
  /** 앱에서 관리하는 현재 파일 목록입니다. */
  value?: File[]
  /** 추가하거나 삭제한 뒤의 전체 파일 목록을 받습니다. */
  onValueChange?: (files: File[]) => void
  /** 받을 형식입니다. 쉼표로 구분하며 끌어다 놓은 파일에도 적용합니다. */
  accept?: string
  /** 받을 수 있는 최대 개수입니다. 1이면 새 파일로 바꿉니다. */
  maxFiles?: number
  /** 파일 하나의 최대 크기(byte)입니다. */
  maxSize?: number
  /** 파일을 받을 수 없으면 이유를 문자열로 반환합니다. */
  validate?: (file: File) => string | null | undefined
  /** 받지 못한 파일과 이유를 받습니다. reason은 type, size, count, invalid 중 하나입니다. */
  onReject?: (rejections: FileRejection[]) => void
  /** 폼에 파일을 제출할 때 쓰는 키입니다. */
  name?: string
  /** 폼 제출에 필요한 입력으로 지정합니다. */
  required?: boolean
  /** 사용자 조작을 막습니다. */
  disabled?: boolean
}

export interface FileInputListProps extends Omit<ComponentPropsWithRef<"ul">, "children"> {
  /** 파일마다 실행하며 FileInputItem을 반환합니다. 생략하면 이름, 크기, 삭제 버튼을 표시합니다. */
  children?: (file: File) => ReactNode
}
