import { createElement, type ComponentType } from "react"
import { mergeClassName } from "./class-name"

/**
 * Base UI 부품에 `data-slot`과 기본 클래스를 붙여 공개 부품으로 만든다. 사용자가 넘긴 `className`은
 * 기본 클래스에 더해진다. `defaults`는 속성을 생략했을 때만 쓰인다.
 */
export function part<Props>(
  Component: ComponentType<Props>,
  slot: string,
  className?: string,
  defaults?: Partial<Props>,
) {
  function Part(props: Props) {
    const own = (props as { className?: string }).className
    return createElement(
      Component as ComponentType<object>,
      {
        "data-slot": slot,
        ...defaults,
        ...props,
        className: mergeClassName(className, own) || undefined,
      } as object,
    )
  }
  Part.displayName = slot
    .split("-")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join("")
  return Part
}
