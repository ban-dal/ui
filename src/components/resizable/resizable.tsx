import {
  Children,
  createContext,
  isValidElement,
  use,
  useId,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type KeyboardEvent,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
} from "react"
import { useControlled } from "../shared/use-controlled"
import { handleRange, initialSizes, resizeAt } from "./sizes"
import { resizableClassName } from "./styles"
import type { ResizablePanelProps, ResizableProps } from "./types"

interface State {
  id: string
  horizontal: boolean
  sizes: number[]
  panels: ResizablePanelProps[]
  resize: (handle: number, size: number) => void
}
const ResizableContext = createContext<State | null>(null)
/** 패널과 구분선이 몇 번째인지 알려 준다. */
const IndexContext = createContext(0)

function useResizable() {
  const context = use(ResizableContext)
  if (!context) throw new Error("Resizable 부품은 Resizable 안에서 사용해야 합니다.")
  return context
}

const isPanel = (node: ReactNode): node is ReactElement<ResizablePanelProps> =>
  isValidElement(node) && node.type === ResizablePanel

export function Resizable({
  orientation = "horizontal",
  sizes: controlled,
  onSizesChange,
  className,
  children,
  ...props
}: ResizableProps) {
  const id = useId()
  const nodes = Children.toArray(children)
  const panels = nodes.filter(isPanel).map((node) => node.props)
  const [own, setSizes] = useControlled(controlled, initialSizes(panels))
  // 패널 수가 바뀌면 이전 크기를 쓸 수 없으므로 다시 나눈다.
  const sizes = own.length === panels.length ? own : initialSizes(panels)
  const resize = (handle: number, size: number) => {
    const next = resizeAt(sizes, panels, handle, size)
    if (next === sizes) return
    setSizes(next)
    onSizesChange?.(next)
  }
  return (
    <ResizableContext
      value={{ id, horizontal: orientation === "horizontal", sizes, panels, resize }}
    >
      <div
        data-slot="resizable"
        data-orientation={orientation}
        {...props}
        className={resizableClassName(className)}
      >
        {nodes.map((node, index) => (
          <IndexContext key={index} value={nodes.slice(0, index + 1).filter(isPanel).length - 1}>
            {node}
          </IndexContext>
        ))}
      </div>
    </ResizableContext>
  )
}

export function ResizablePanel({
  defaultSize: _defaultSize,
  minSize: _minSize,
  maxSize: _maxSize,
  collapsible: _collapsible,
  style,
  ...props
}: ResizablePanelProps) {
  const { id, sizes } = useResizable()
  const index = use(IndexContext)
  const collapsed = sizes[index] === 0
  return (
    <div
      id={id + "-panel-" + index}
      data-slot="resizable-panel"
      data-collapsed={collapsed ? "" : undefined}
      // 접힌 패널의 버튼과 입력창에 포커스가 들어가지 않게 한다.
      inert={collapsed}
      {...props}
      style={{ ...style, flex: sizes[index] + " 1 0" }}
    />
  )
}

export function ResizableHandle(props: Omit<ComponentPropsWithRef<"div">, "ref">) {
  const { id, horizontal, sizes, panels, resize } = useResizable()
  const index = use(IndexContext)
  const [dragging, setDragging] = useState(false)
  const start = useRef({ point: 0, size: 0, scale: 0 })
  /** 접기 전 크기. 다시 펼칠 때 쓴다. */
  const previous = useRef<number | undefined>(undefined)
  const size = sizes[index]
  const { min, max, total } = handleRange(sizes, panels, index)
  const before = panels[index]

  const point = (event: PointerEvent) => (horizontal ? event.clientX : event.clientY)
  const isRTL = (node: HTMLElement) => horizontal && getComputedStyle(node).direction === "rtl"

  const toggle = () => {
    if (size > 0) {
      previous.current = size
      resize(index, 0)
    } else resize(index, previous.current ?? before.defaultSize ?? min)
  }
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = (event.shiftKey ? 10 : 2) * (isRTL(event.currentTarget) ? -1 : 1)
    const next = {
      [horizontal ? "ArrowLeft" : "ArrowUp"]: size - step,
      [horizontal ? "ArrowRight" : "ArrowDown"]: size + step,
      Home: min,
      End: max,
    }[event.key]
    if (event.key === "Enter" && before.collapsible) toggle()
    else if (next !== undefined) {
      // 접힌 패널은 첫 입력에서 최소 크기로 펼친다.
      if (before.collapsible && next < min) resize(index, 0)
      else resize(index, size === 0 && next > 0 ? Math.max(next, min) : next)
    } else return
    event.preventDefault()
  }

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <div
      role="separator"
      tabIndex={0}
      data-slot="resizable-handle"
      data-dragging={dragging ? "" : undefined}
      aria-label="크기 조절"
      aria-orientation={horizontal ? "vertical" : "horizontal"}
      aria-controls={id + "-panel-" + index}
      aria-valuenow={Math.round(size)}
      aria-valuemin={before.collapsible ? 0 : Math.round(min)}
      aria-valuemax={Math.round(panels[index + 1]?.collapsible ? total : max)}
      {...props}
      onKeyDown={(event) => {
        props.onKeyDown?.(event)
        if (!event.defaultPrevented) onKeyDown(event)
      }}
      onDoubleClick={() => before.defaultSize !== undefined && resize(index, before.defaultSize)}
      onPointerDown={(event) => {
        if (event.button !== 0) return
        const node = event.currentTarget
        const group = node.parentElement!.getBoundingClientRect()
        node.setPointerCapture(event.pointerId)
        start.current = {
          point: point(event),
          size,
          scale: ((isRTL(node) ? -1 : 1) * 100) / (horizontal ? group.width : group.height),
        }
        setDragging(true)
      }}
      onPointerMove={(event) => {
        if (!dragging) return
        const { point: from, size: initial, scale } = start.current
        resize(index, initial + (point(event) - from) * scale)
      }}
      onLostPointerCapture={() => setDragging(false)}
    />
  )
}
