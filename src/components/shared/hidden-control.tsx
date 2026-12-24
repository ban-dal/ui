import { Field } from "@base-ui/react/field"
import type { ComponentPropsWithRef, ReactNode } from "react"

export interface HiddenControlProps {
  value: string
  id?: string
  name?: string
  form?: string
  required?: boolean
  disabled?: boolean
  onFocus: () => void
  /** 숨긴 입력을 `input`으로 받아 화면에 보이는 컨트롤과 함께 그린다. */
  children: (control: {
    input: ReactNode
    disabled?: boolean
    invalid: boolean
    describedBy?: string
  }) => ReactNode
}

const hidden = {
  position: "absolute",
  width: 1,
  height: 1,
  padding: 0,
  border: 0,
  margin: -1,
  overflow: "hidden",
  clipPath: "inset(50%)",
} as const

/**
 * 네이티브 input 하나로 표현할 수 없는 컨트롤을 폼과 Field에 연결한다. 숨긴 입력이 폼 제출과
 * required 검사, 라벨 연결을 맡고 포커스는 `onFocus`로 보이는 컨트롤에 넘긴다.
 */
export function HiddenControl({ value, children, onFocus, ...props }: HiddenControlProps) {
  return (
    <Field.Control
      {...props}
      value={value}
      render={(control, state) => {
        const input = control as ComponentPropsWithRef<"input">
        return (
          <>
            {children({
              disabled: input.disabled,
              invalid: state.valid === false,
              describedBy: input["aria-describedby"],
              input: (
                <input
                  {...input}
                  aria-hidden
                  tabIndex={-1}
                  autoComplete="off"
                  data-slot="hidden-control"
                  style={hidden}
                  onChange={() => {}}
                  onFocus={onFocus}
                />
              ),
            })}
          </>
        )
      }}
    />
  )
}

/** 숨긴 입력에 연결된 라벨을 보이는 컨트롤의 이름으로도 쓴다. */
export function labelIds(root: HTMLElement | null) {
  const input = root?.querySelector<HTMLInputElement>('[data-slot="hidden-control"]')
  return Array.from(input?.labels ?? [], (label, index) => {
    label.id ||= input!.id + "-label-" + index
    return label.id
  }).join(" ")
}
