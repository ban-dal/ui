import { useEffect, useState } from "react"

/**
 * 폼을 초기화하면 `onReset`을 실행한다. 값을 React 상태로 가진 컨트롤은 브라우저가 되돌리지 못하므로
 * 여기서 처음 값으로 되돌린다.
 */
export function useFormReset(
  getForm: () => HTMLFormElement | null | undefined,
  onReset: () => void,
) {
  const [, render] = useState(0)
  useEffect(() => {
    const listener = (event: Event) => {
      if (event.defaultPrevented || event.target !== getForm()) return
      // 브라우저는 이 이벤트가 끝난 뒤에 입력을 되돌린다. 그다음에 다시 렌더링해야 화면과 제출값이 같다.
      setTimeout(() => {
        onReset()
        render((count) => count + 1)
      })
    }
    document.addEventListener("reset", listener)
    return () => document.removeEventListener("reset", listener)
  })
}
