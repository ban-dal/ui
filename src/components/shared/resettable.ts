import { createElement, useRef, type ComponentType, type Ref } from "react"
import { setRefs } from "./set-refs"
import { useControlled } from "./use-controlled"
import { useFormReset } from "./use-form-reset"

interface Options {
  /** 값을 담는 속성. 기본값은 `value`다. */
  prop?: "value" | "checked"
  /** 처음 값을 정하지 않았을 때의 값 */
  empty: (props: { min?: number }) => unknown
  /** 폼을 찾을 요소를 받는 속성. 직접 그리는 요소가 없는 부품은 `inputRef`를 쓴다. */
  refProp?: "ref" | "inputRef"
}

/** 값을 스스로 가진 Base UI 부품이 폼을 초기화하면 처음 값으로 돌아가게 한다. */
export function resettable<Part>(
  Component: Part,
  { prop = "value", empty, refProp = "ref" }: Options,
) {
  const name = prop[0].toUpperCase() + prop.slice(1)
  const [initialProp, changeProp] = ["default" + name, "on" + name + "Change"]

  function Resettable(props: Record<string, unknown>) {
    const initial = props[initialProp] ?? empty(props)
    const [value, setValue] = useControlled(props[prop], initial)
    const node = useRef<HTMLElement>(null)
    const onChange = props[changeProp] as ((next: unknown, details: object) => void) | undefined
    useFormReset(
      () =>
        props.form
          ? document.querySelector<HTMLFormElement>("form#" + CSS.escape(props.form as string))
          : node.current?.closest("form"),
      () => setValue(initial),
    )
    return createElement(Component as ComponentType<object>, {
      ...props,
      [prop]: value,
      [initialProp]: undefined,
      [changeProp]: (next: unknown, details: { isCanceled: boolean }) => {
        onChange?.(next, details)
        if (!details.isCanceled) setValue(next)
      },
      [refProp]: (element: HTMLElement | null) =>
        setRefs(element, node, props[refProp] as Ref<HTMLElement>),
    })
  }
  return Resettable as Part
}
