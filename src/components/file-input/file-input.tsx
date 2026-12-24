import { X } from "lucide-react"
import {
  createContext,
  use,
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type RefObject,
} from "react"
import { mergeClassName } from "../shared/class-name"
import { announce } from "../shared/announce"
import { handle } from "../shared/handler"
import { useControlled } from "../shared/use-controlled"
import { useFormReset } from "../shared/use-form-reset"
import { addFiles, formatFileSize } from "./files"
import { fileInputStyles as css } from "./styles"
import type { FileInputListProps, FileInputProps } from "./types"

interface State {
  files: File[]
  disabled?: boolean
  input: RefObject<HTMLInputElement | null>
  add: (files: File[]) => void
  remove: (file: File) => void
}
const FileInputContext = createContext<State | null>(null)
const FileContext = createContext<File | null>(null)

function useFileInput() {
  const context = use(FileInputContext)
  if (!context) throw new Error("FileInput 부품은 FileInput 안에서 사용해야 합니다.")
  return context
}

/** 화면의 목록과 같은 파일이 제출되도록 네이티브 입력의 파일을 바꾼다. */
function submitFiles(input: HTMLInputElement | null, files: File[]) {
  if (!input) return
  const transfer = new DataTransfer()
  for (const file of files) transfer.items.add(file)
  input.files = transfer.files
}

export function FileInput({
  value,
  onValueChange,
  accept,
  maxFiles = Number.POSITIVE_INFINITY,
  maxSize,
  validate,
  onReject,
  name,
  required,
  disabled,
  className,
  children,
  id,
  ...props
}: FileInputProps) {
  const [files, setFiles] = useControlled<File[]>(value, [])
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => submitFiles(input.current, files), [files])

  const change = (next: File[]) => {
    setFiles(next)
    onValueChange?.(next)
  }
  // 브라우저가 파일 입력을 비우므로 앱이 관리하는 목록도 비우도록 알린다.
  useFormReset(
    () => input.current?.form,
    () => {
      if (files.length) change([])
    },
  )
  const add = (incoming: File[]) => {
    if (disabled) return
    // 새로 고른 파일로 바뀐 네이티브 입력을 되돌린다. 목록이 바뀌면 렌더링한 뒤 다시 맞춘다.
    submitFiles(input.current, files)
    const result = addFiles(files, incoming, { accept, maxFiles, maxSize, validate })
    if (result.rejected.length) onReject?.(result.rejected)
    const same =
      result.files.length === files.length && result.files.every((file, i) => file === files[i])
    if (same) return
    change(result.files)
    announce("파일 " + result.files.length + "개 선택")
  }
  const remove = (file: File) => {
    change(files.filter((item) => item !== file))
    announce(file.name + " 삭제")
  }

  return (
    <FileInputContext value={{ files, disabled, input, add, remove }}>
      <div
        data-slot="file-input"
        data-disabled={disabled ? "" : undefined}
        {...props}
        className={mergeClassName(css.root, className)}
      >
        <input
          ref={input}
          type="file"
          id={id}
          name={name}
          accept={accept}
          multiple={maxFiles > 1}
          required={required}
          disabled={disabled}
          tabIndex={-1}
          aria-hidden
          data-slot="file-input-control"
          className={css.control}
          onChange={(event) => add(Array.from(event.target.files ?? []))}
        />
        {children}
      </div>
    </FileInputContext>
  )
}

export function FileInputTrigger(props: ComponentPropsWithRef<"button">) {
  const { input, disabled } = useFileInput()
  return (
    <button
      type="button"
      data-slot="file-input-trigger"
      disabled={disabled}
      {...props}
      className={mergeClassName(css.trigger, props.className)}
      onClick={(event) => handle(event, props.onClick, () => input.current?.click())}
    />
  )
}

/** 파일을 끌어다 놓는 영역. 키보드로도 고를 수 있도록 안에 FileInputTrigger를 둔다. */
export function FileInputDropzone(props: ComponentPropsWithRef<"div">) {
  const { add, disabled } = useFileInput()
  const [dragging, setDragging] = useState(false)
  return (
    <div
      data-slot="file-input-dropzone"
      data-dragging={dragging ? "" : undefined}
      {...props}
      className={mergeClassName(css.dropzone, props.className)}
      // 파일을 받으려면 넘긴 핸들러도 preventDefault를 호출하므로, 호출했더라도 기본 동작을 이어 간다.
      onDragOver={(event) => {
        props.onDragOver?.(event)
        if (!event.dataTransfer.types.includes("Files")) return
        event.preventDefault()
        event.dataTransfer.dropEffect = disabled ? "none" : "copy"
        setDragging(!disabled)
      }}
      onDragLeave={(event) => {
        props.onDragLeave?.(event)
        // 안쪽 요소로 옮겨 갈 때는 아직 영역 안에 있다.
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false)
      }}
      onDrop={(event) => {
        props.onDrop?.(event)
        event.preventDefault()
        setDragging(false)
        add(Array.from(event.dataTransfer.files))
      }}
    />
  )
}

export function FileInputList({
  children = (file) => (
    <FileInputItem>
      <span data-slot="file-input-item-name" className={css.name}>
        {file.name}
      </span>
      <span data-slot="file-input-item-size" className={css.size}>
        {formatFileSize(file.size)}
      </span>
      <FileInputItemRemove />
    </FileInputItem>
  ),
  ...props
}: FileInputListProps) {
  const { files } = useFileInput()
  if (!files.length) return null
  return (
    <ul
      data-slot="file-input-list"
      aria-label="선택한 파일"
      {...props}
      className={mergeClassName(css.list, props.className)}
    >
      {files.map((file) => (
        <FileContext key={file.name + file.size + file.lastModified} value={file}>
          {children(file)}
        </FileContext>
      ))}
    </ul>
  )
}

export function FileInputItem(props: ComponentPropsWithRef<"li">) {
  return (
    <li
      data-slot="file-input-item"
      {...props}
      className={mergeClassName(css.item, props.className)}
    />
  )
}

export function FileInputItemRemove({ children, ...props }: ComponentPropsWithRef<"button">) {
  const { remove, disabled } = useFileInput()
  const file = use(FileContext)
  if (!file) throw new Error("FileInputItemRemove는 FileInputList 안에서 사용해야 합니다.")
  return (
    <button
      type="button"
      data-slot="file-input-item-remove"
      aria-label={file.name + " 삭제"}
      disabled={disabled}
      {...props}
      className={mergeClassName(css.remove, props.className)}
      onClick={(event) =>
        handle(event, props.onClick, (event) => {
          // 지운 항목과 함께 포커스가 사라지지 않도록 옆 항목이나 선택 버튼으로 옮긴다.
          const root = event.currentTarget.closest('[data-slot="file-input"]')
          const item = event.currentTarget.closest('[data-slot="file-input-item"]')
          const next =
            (item?.nextElementSibling ?? item?.previousElementSibling)?.querySelector<HTMLElement>(
              '[data-slot="file-input-item-remove"]',
            ) ?? root?.querySelector<HTMLElement>('[data-slot="file-input-trigger"]')
          next?.focus()
          remove(file)
        })
      }
    >
      {children ?? <X aria-hidden />}
    </button>
  )
}
