import type { ComponentPropsWithRef, ReactNode } from "react"

export interface PaginationProps extends Omit<ComponentPropsWithRef<"nav">, "onChange"> {
  /** 전체 쪽수입니다. */
  pageCount: number
  /** 앱에서 관리하는 현재 쪽입니다. 1부터 시작합니다. */
  page?: number
  /** 처음 표시할 쪽입니다. */
  defaultPage?: number
  /** 이동할 쪽 번호를 받습니다. */
  onPageChange?: (page: number) => void
  /** 현재 쪽의 양옆에 표시할 번호 수입니다. */
  siblings?: number
  /** 처음과 끝에 항상 표시할 번호 수입니다. */
  boundaries?: number
  /** 쪽마다 주소가 있을 때 사용합니다. 버튼 대신 링크로 렌더링합니다. */
  getHref?: (page: number) => string
  /** 모든 이동을 막습니다. */
  disabled?: boolean
  /** 기본 배치 대신 직접 조합한 부품입니다. */
  children?: ReactNode
}

export interface PaginationLinkProps extends Omit<ComponentPropsWithRef<"button">, "ref"> {
  /** 이동할 쪽 번호입니다. */
  page: number
}
export type PaginationStepProps = Omit<PaginationLinkProps, "page">
