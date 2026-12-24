type ClassName<State> = string | ((state: State) => string | undefined) | undefined

export function cx(...names: (string | false | undefined)[]) {
  return names.filter(Boolean).join(" ")
}

/** 부품의 기본 클래스에 사용자가 넘긴 `className`을 더한다. Base UI처럼 상태를 받는 함수도 쓸 수 있다. */
export function mergeClassName(base: string | undefined, className?: string): string
export function mergeClassName<State>(
  base: string | undefined,
  className: ClassName<State>,
): string | ((state: State) => string)
export function mergeClassName<State>(base: string | undefined, className: ClassName<State>) {
  if (typeof className === "function") return (state: State) => cx(base, className(state))
  return cx(base, className)
}
