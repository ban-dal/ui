import { Toast as Base } from "@base-ui/react/toast"
import { X } from "lucide-react"
import type { CSSProperties } from "react"
import { part } from "../shared/part"
import { toastStyles as css } from "./styles"
import type { ToastRegionProps } from "./types"

/** 컴포넌트 밖에서도 알림을 띄우는 관리자를 만든다. ToastRegion에 전달해 표시한다. */
export const createToastManager = Base.createToastManager
/** ToastRegion 안쪽에서 현재 알림 목록을 읽는다. */
export const useToastManager = Base.useToastManager

export const Toast = part(Base.Root, "toast", css.root)
export const ToastContent = part(Base.Content, "toast-body", css.body)
export const ToastTitle = part(Base.Title, "toast-title", css.title)
export const ToastDescription = part(Base.Description, "toast-description", css.description)
export const ToastAction = part(Base.Action, "toast-action", css.action)
export const ToastClose = part(Base.Close, "toast-close", css.close)

export function ToastRegion({ toastManager, timeout, limit, ...props }: ToastRegionProps) {
  return (
    <Base.Provider toastManager={toastManager} timeout={timeout} limit={limit}>
      <Stack {...props} />
    </Base.Provider>
  )
}

function Stack({
  side = "bottom",
  align = "end",
  closeLabel = "닫기",
  children,
}: Pick<ToastRegionProps, "side" | "align" | "closeLabel" | "children">) {
  const { toasts } = Base.useToastManager()
  return (
    <Base.Portal>
      <Base.Viewport
        data-slot="toast-region"
        className={css.region}
        data-side={side}
        data-align={align}
        style={{ "--toast-count": toasts.length } as CSSProperties}
      >
        {toasts.map(
          (toast) =>
            children?.(toast) ?? (
              <Toast
                key={toast.id}
                toast={toast}
                swipeDirection={side === "top" ? ["up", "right"] : ["down", "right"]}
              >
                <ToastContent>
                  <div data-slot="stack">
                    <ToastTitle />
                    <ToastDescription />
                  </div>
                  <ToastAction />
                  <ToastClose aria-label={closeLabel}>
                    <X aria-hidden />
                  </ToastClose>
                </ToastContent>
              </Toast>
            ),
        )}
      </Base.Viewport>
    </Base.Portal>
  )
}
