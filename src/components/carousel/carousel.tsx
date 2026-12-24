import { ChevronLeft, ChevronRight } from "lucide-react"
import {
  Children,
  createContext,
  isValidElement,
  use,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type RefObject,
} from "react"
import { mergeClassName } from "../shared/class-name"
import { useControlled } from "../shared/use-controlled"
import { carouselStyles as css } from "./styles"
import type { CarouselIndicatorGroupProps, CarouselProps } from "./types"

interface State {
  index: number
  count: number
  setCount: (count: number) => void
  viewport: RefObject<HTMLDivElement | null>
  go: (index: number) => void
  onScroll: () => void
}
const CarouselContext = createContext<State | null>(null)
const SlideContext = createContext({ index: 0, count: 0 })

function useCarousel() {
  const context = use(CarouselContext)
  if (!context) throw new Error("Carousel 부품은 Carousel 안에서 사용해야 합니다.")
  return context
}

const slidesOf = (viewport: HTMLElement) =>
  Array.from(viewport.querySelectorAll<HTMLElement>('[data-slot="carousel-item"]'))

/** 슬라이드의 시작 위치를 뷰포트의 시작 위치에 맞추려면 옮겨야 할 거리. RTL이면 오른쪽끼리 잰다. */
function distance(viewport: HTMLElement, slide: HTMLElement) {
  const edge = getComputedStyle(viewport).direction === "rtl" ? "right" : "left"
  return slide.getBoundingClientRect()[edge] - viewport.getBoundingClientRect()[edge]
}

/** 네이티브 스크롤로 넘기는 슬라이드. 터치와 트랙패드 동작은 브라우저가 맡는다. */
export function Carousel({
  index: controlled,
  defaultIndex = 0,
  onIndexChange,
  className,
  ...props
}: CarouselProps) {
  const [index, setIndex] = useControlled(controlled, defaultIndex)
  const [count, setCount] = useState(0)
  const viewport = useRef<HTMLDivElement>(null)
  /** 버튼으로 이동하는 동안 지나가는 슬라이드를 현재 슬라이드로 알리지 않는다. */
  const target = useRef<number | null>(null)
  const settled = useRef<number | undefined>(undefined)

  const change = (next: number) => {
    if (next === index) return
    setIndex(next)
    onIndexChange?.(next)
  }

  const mounted = useRef(false)
  useLayoutEffect(() => {
    const node = viewport.current
    const slide = node && slidesOf(node)[index]
    const smooth = mounted.current && !matchMedia("(prefers-reduced-motion: reduce)").matches
    mounted.current = true
    if (!node || !slide) return
    const left = distance(node, slide)
    // 사용자가 직접 넘겨 이미 도착한 위치라면 스크롤을 건드리지 않는다.
    if (Math.abs(left) < 2 || (target.current === null && smooth && isNearest(node, index))) return
    target.current = index
    node.scrollBy({ left, behavior: smooth ? "smooth" : "instant" })
  }, [index, count])

  useEffect(() => () => clearTimeout(settled.current), [])

  const onScroll = () => {
    const node = viewport.current
    if (!node) return
    clearTimeout(settled.current)
    settled.current = window.setTimeout(() => {
      target.current = null
      change(nearest(node))
    }, 120)
    if (target.current === null) change(nearest(node))
  }

  return (
    <CarouselContext value={{ index, count, setCount, viewport, go: change, onScroll }}>
      <section
        data-slot="carousel"
        aria-roledescription="캐러셀"
        {...props}
        className={mergeClassName(css.root, className)}
      />
    </CarouselContext>
  )
}

function nearest(viewport: HTMLElement) {
  const distances = slidesOf(viewport).map((slide) => Math.abs(distance(viewport, slide)))
  return Math.max(0, distances.indexOf(Math.min(...distances)))
}
const isNearest = (viewport: HTMLElement, index: number) => nearest(viewport) === index

export function CarouselViewport(props: Omit<ComponentPropsWithRef<"div">, "ref">) {
  const { viewport, onScroll } = useCarousel()
  return (
    <div
      data-slot="carousel-viewport"
      role="group"
      aria-label="슬라이드"
      tabIndex={0}
      {...props}
      className={mergeClassName(css.viewport, props.className)}
      ref={viewport}
      onScroll={(event) => {
        props.onScroll?.(event)
        onScroll()
      }}
    />
  )
}

export function CarouselContent({ children, ...props }: ComponentPropsWithRef<"div">) {
  const { setCount } = useCarousel()
  const slides = Children.toArray(children)
  const count = slides.length
  useLayoutEffect(() => setCount(count), [count, setCount])
  return (
    <div
      data-slot="carousel-content"
      {...props}
      className={mergeClassName(css.content, props.className)}
    >
      {slides.map((slide, index) => (
        <SlideContext
          // 앞 슬라이드를 없애도 남은 슬라이드가 다시 마운트되지 않도록 자식의 key를 그대로 쓴다.
          key={isValidElement(slide) ? slide.key : index}
          value={{ index, count }}
        >
          {slide}
        </SlideContext>
      ))}
    </div>
  )
}

export function CarouselItem(props: ComponentPropsWithRef<"div">) {
  const { index, count } = use(SlideContext)
  return (
    <div
      data-slot="carousel-item"
      role="group"
      aria-roledescription="슬라이드"
      aria-label={count + "개 중 " + (index + 1) + "번째"}
      {...props}
      className={mergeClassName(css.item, props.className)}
    />
  )
}

function StepButton({ step, ...props }: ComponentPropsWithRef<"button"> & { step: 1 | -1 }) {
  const { index, count, go } = useCarousel()
  const next = index + step
  const blocked = next < 0 || next >= count
  return (
    <button
      type="button"
      // 끝에 도달해도 포커스를 잃지 않도록 disabled 대신 aria-disabled를 쓴다.
      aria-disabled={blocked || undefined}
      data-disabled={blocked ? "" : undefined}
      {...props}
      onClick={(event) => {
        props.onClick?.(event)
        if (!event.defaultPrevented && !blocked) go(next)
      }}
    />
  )
}

export function CarouselPrevious({ children, ...props }: ComponentPropsWithRef<"button">) {
  return (
    <StepButton
      step={-1}
      data-slot="carousel-previous"
      aria-label="이전 슬라이드"
      {...props}
      className={mergeClassName(css.previous, props.className)}
    >
      {children ?? <ChevronLeft aria-hidden />}
    </StepButton>
  )
}

export function CarouselNext({ children, ...props }: ComponentPropsWithRef<"button">) {
  return (
    <StepButton
      step={1}
      data-slot="carousel-next"
      aria-label="다음 슬라이드"
      {...props}
      className={mergeClassName(css.next, props.className)}
    >
      {children ?? <ChevronRight aria-hidden />}
    </StepButton>
  )
}

/** 슬라이드 수만큼 점을 그린다. 누르면 그 슬라이드로 이동한다. */
export function CarouselIndicatorGroup({
  getLabel = (index) => index + 1 + "번째 슬라이드",
  ...props
}: CarouselIndicatorGroupProps) {
  const { index: current, count, go } = useCarousel()
  return (
    <div
      data-slot="carousel-indicator-group"
      role="group"
      aria-label="슬라이드 선택"
      {...props}
      className={mergeClassName(css.indicatorGroup, props.className)}
    >
      {Array.from({ length: count }, (_, index) => (
        <button
          key={index}
          type="button"
          data-slot="carousel-indicator"
          className={css.indicator}
          aria-label={getLabel(index)}
          aria-current={index === current ? "true" : undefined}
          onClick={() => go(index)}
        />
      ))}
    </div>
  )
}
