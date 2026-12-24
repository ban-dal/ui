import type { Ref, RefObject } from "react"

/** 부품이 쓰는 ref와 사용자가 넘긴 ref에 같은 요소를 연결한다. */
export function setRefs<Node>(
  node: Node | null,
  own: RefObject<Node | null>,
  ref: Ref<Node> | undefined,
): void | (() => void) {
  own.current = node
  if (typeof ref === "function") return ref(node)
  if (ref) ref.current = node
}
