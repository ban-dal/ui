import { useState } from "react"

/** `value`가 있으면 앱이, 없으면 컴포넌트가 상태를 소유한다. */
export function useControlled<Value>(value: Value | undefined, initial: Value) {
  const [own, setOwn] = useState(initial)
  return [value === undefined ? own : value, setOwn] as const
}
