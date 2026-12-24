import { Field } from "@base-ui/react/field"
import { useRef, type ComponentPropsWithRef, type FocusEvent, type ReactNode } from "react"
import { useFormReset } from "./use-form-reset"

export interface HiddenControlProps {
  value: string
  id?: string
  name?: string
  form?: string
  required?: boolean
  disabled?: boolean
  onFocus: () => void
  onFormReset: () => void
  /** 숨긴 입력을 `input`으로 받아 화면에 보이는 컨트롤과 함께 그린다. */
  children: (control: {
    input: ReactNode
    disabled?: boolean
    invalid: boolean
    describedBy?: string
    /** 포커스가 컨트롤 밖으로 나가면 실행한다. Field가 이때 값을 검증한다. */
    onBlur: (event: FocusEvent) => void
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
export function HiddenControl({
  value,
  children,
  onFocus,
  onFormReset,
  ...props
}: HiddenControlProps) {
  const node = useRef<HTMLInputElement>(null)
  useFormReset(() => node.current?.form, onFormReset)
  return (
    <Field.Control
      {...props}
      ref={node}
      value={value}
      render={(control, state) => {
        const input = control as ComponentPropsWithRef<"input">
        return (
          <>
            {children({
              disabled: input.disabled,
              invalid: state.valid === false,
              describedBy: input["aria-describedby"],
              // Field는 이벤트가 일어난 요소의 값을 읽으므로 숨긴 입력에서 일어난 것으로 바꿔 전달한다.
              onBlur: (event) =>
                input.onBlur?.(Object.create(event, { currentTarget: { value: node.current } })),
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
                  // 포커스를 넘기면서 생기는 blur로는 검증하지 않는다.
                  onBlur={() => {}}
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
