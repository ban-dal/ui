import { Input } from "@base-ui/react/input"
import { X } from "lucide-react"
import { useRef, useState, type KeyboardEvent } from "react"
import { mergeClassName } from "../shared/class-name"
import { announce } from "../shared/announce"
import { handle } from "../shared/handler"
import { useControlled } from "../shared/use-controlled"
import { useFormReset } from "../shared/use-form-reset"
import { tokenInputStyles as css } from "./styles"
import { addTokens } from "./tokens"
import type { TokenInputProps } from "./types"

export function TokenInput({
  value,
  defaultValue = [],
  onValueChange,
  validate,
  maxTokens,
  getRemoveLabel = (token) => token + " 삭제",
  name,
  form,
  required,
  disabled,
  readOnly,
  placeholder,
  className,
  ...props
}: TokenInputProps) {
  const [tokens, setTokens] = useControlled(value, defaultValue)
  const [text, setText] = useState("")
  const [invalid, setInvalid] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const locked = disabled || readOnly

  useFormReset(
    () => input.current?.form,
    () => {
      setTokens(defaultValue)
      setText("")
      setInvalid(false)
    },
  )

  const change = (next: string[]) => {
    setTokens(next)
    onValueChange?.(next)
  }
  const add = (source: string) => {
    const result = addTokens(tokens, source, { validate, maxTokens })
    if (result.tokens.length > tokens.length) {
      change(result.tokens)
      announce(result.tokens.slice(tokens.length).join(", ") + " 추가")
    }
    setText(result.rest)
    setInvalid(result.rest !== "")
  }
  const remove = (index: number) => {
    change(tokens.toSpliced(index, 1))
    announce(tokens[index] + " 삭제")
    input.current?.focus()
  }
  const focusToken = (index: number) =>
    root.current
      ?.querySelectorAll<HTMLElement>('[data-slot="token-input-token-remove"]')
      [index]?.focus()

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    // 한글을 조합하는 중의 Enter는 글자를 확정할 뿐 항목을 추가하지 않는다.
    if (event.nativeEvent.isComposing || locked) return
    const { selectionStart, selectionEnd } = event.currentTarget
    const atStart = selectionStart === 0 && selectionEnd === 0
    if ((event.key === "Enter" || event.key === ",") && text.trim()) {
      event.preventDefault()
      add(text)
    } else if (event.key === "Backspace" && atStart && tokens.length) {
      event.preventDefault()
      remove(tokens.length - 1)
    } else if (event.key === "ArrowLeft" && atStart && tokens.length) {
      event.preventDefault()
      focusToken(tokens.length - 1)
    }
  }

  return (
    <div
      ref={root}
      data-slot="token-input"
      data-disabled={disabled ? "" : undefined}
      className={mergeClassName(css.root, className)}
      onMouseDown={(event) => {
        if ((event.target as Element).closest("input, button")) return
        event.preventDefault()
        input.current?.focus()
      }}
    >
      {tokens.map((token, index) => (
        <span key={token} data-slot="token-input-token" className={css.token}>
          <span data-slot="token-input-token-label" className={css.label}>
            {token}
          </span>
          {!readOnly && (
            <button
              type="button"
              data-slot="token-input-token-remove"
              className={css.remove}
              aria-label={getRemoveLabel(token)}
              disabled={disabled}
              tabIndex={-1}
              onClick={() => remove(index)}
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft") focusToken(Math.max(0, index - 1))
                else if (event.key === "ArrowRight") {
                  if (index === tokens.length - 1) input.current?.focus()
                  else focusToken(index + 1)
                } else if (event.key === "Backspace" || event.key === "Delete") remove(index)
                else return
                event.preventDefault()
              }}
            >
              <X aria-hidden />
            </button>
          )}
          {name && (
            <input type="hidden" name={name} form={form} value={token} disabled={disabled} />
          )}
        </span>
      ))}
      <Input
        autoComplete="off"
        {...props}
        ref={input}
        data-slot="token-input-editor"
        className={css.editor}
        aria-invalid={invalid || props["aria-invalid"] || undefined}
        form={form}
        // 입력창은 항목을 추가할 때마다 비워지므로 항목이 없을 때만 필수로 검사한다.
        required={required && !tokens.length}
        disabled={disabled}
        readOnly={readOnly}
        placeholder={tokens.length ? undefined : placeholder}
        value={text}
        onValueChange={(next) => {
          setText(next)
          setInvalid(false)
        }}
        onKeyDown={(event) => handle(event, props.onKeyDown, onKeyDown)}
        onPaste={(event) =>
          handle(event, props.onPaste, (event) => {
            const pasted = event.clipboardData.getData("text")
            if (locked || !/[,\n\t]/.test(pasted)) return
            event.preventDefault()
            add(text + pasted)
          })
        }
        onBlur={(event) => {
          props.onBlur?.(event)
          // 입력만 하고 Enter를 누르지 않은 글자도 잃지 않도록 추가한다.
          if (!locked && text.trim()) add(text)
        }}
      />
    </div>
  )
}
