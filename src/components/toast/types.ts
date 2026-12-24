import type { Toast } from "@base-ui/react/toast"
import type { ReactNode } from "react"

export interface ToastRegionProps {
  /** createToastManager()로 만든 관리자입니다. 여기에 add()한 알림을 표시합니다. */
  toastManager?: Toast.Provider.Props["toastManager"]
  /** 알림을 닫기까지의 시간(ms)입니다. 0이면 직접 닫을 때까지 유지합니다. */
  timeout?: number
  /** 동시에 표시할 최대 개수입니다. 넘친 알림은 앞선 알림이 닫히면 나타납니다. */
  limit?: number
  /** 알림이 쌓이는 화면 가장자리입니다. */
  side?: "top" | "bottom"
  /** 알림을 가로 방향의 어느 쪽에 붙일지 정합니다. */
  align?: "start" | "center" | "end"
  /** 닫기 버튼의 접근 가능한 이름입니다. */
  closeLabel?: string
  /** 알림의 모양을 바꿀 때 사용합니다. 알림을 받아 Toast를 반환하세요. */
  children?: (toast: Toast.Root.ToastObject) => ReactNode
}
