import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react"
import {
  createContext,
  use,
  type ComponentPropsWithRef,
  type MouseEvent,
  type ReactNode,
} from "react"
import { mergeClassName } from "../shared/class-name"
import { useControlled } from "../shared/use-controlled"
import { paginationRange } from "./range"
import { paginationStyles as css } from "./styles"
import type { PaginationLinkProps, PaginationProps, PaginationStepProps } from "./types"

interface State extends Pick<PaginationProps, "getHref" | "disabled" | "siblings" | "boundaries"> {
  page: number
  pageCount: number
  go: (page: number) => void
}
const PaginationContext = createContext<State | null>(null)

function usePagination() {
  const context = use(PaginationContext)
  if (!context) throw new Error("Pagination 부품은 Pagination 안에서 사용해야 합니다.")
  return context
}

export function Pagination({
  pageCount,
  page: controlled,
  defaultPage = 1,
  onPageChange,
  siblings = 1,
  boundaries = 1,
  getHref,
  disabled,
  children,
  ...props
}: PaginationProps) {
  const [own, setPage] = useControlled(controlled, defaultPage)
  // 목록이 줄어 없어진 쪽을 가리키지 않게 한다.
  const page = Math.min(Math.max(1, own), Math.max(1, pageCount))
  const go = (next: number) => {
    if (next === page) return
    setPage(next)
    onPageChange?.(next)
  }
  return (
    <PaginationContext value={{ page, pageCount, go, getHref, disabled, siblings, boundaries }}>
      <nav data-slot="pagination" aria-label="쪽 이동" {...props}>
        {children ?? (
          <PaginationList>
            <PaginationItem>
              <PaginationPrevious />
            </PaginationItem>
            <PaginationPages />
            <PaginationItem>
              <PaginationNext />
            </PaginationItem>
          </PaginationList>
        )}
      </nav>
    </PaginationContext>
  )
}

export function PaginationList(props: ComponentPropsWithRef<"ul">) {
  return (
    <ul
      data-slot="pagination-list"
      {...props}
      className={mergeClassName(css.list, props.className)}
    />
  )
}

export function PaginationItem(props: ComponentPropsWithRef<"li">) {
  return <li data-slot="pagination-item" {...props} />
}

/** 현재 쪽 주변의 번호와 줄임표를 표시한다. */
export function PaginationPages() {
  const { page, pageCount, siblings, boundaries } = usePagination()
  return paginationRange(page, pageCount, siblings, boundaries).map((entry, index) => (
    <PaginationItem key={entry === "ellipsis" ? "ellipsis-" + index : entry}>
      {entry === "ellipsis" ? <PaginationEllipsis /> : <PaginationLink page={entry} />}
    </PaginationItem>
  ))
}

export function PaginationEllipsis(props: ComponentPropsWithRef<"span">) {
  return (
    <span
      data-slot="pagination-ellipsis"
      aria-hidden
      {...props}
      className={mergeClassName(css.ellipsis, props.className)}
    >
      {props.children ?? "…"}
    </span>
  )
}

function PageControl({
  page: target,
  onClick,
  disabled: ownDisabled,
  ...props
}: PaginationLinkProps) {
  const { pageCount, go, getHref, disabled: allDisabled } = usePagination()
  const disabled = ownDisabled || allDisabled || target < 1 || target > pageCount
  const press = (event: MouseEvent<HTMLElement>) => {
    onClick?.(event as MouseEvent<HTMLButtonElement>)
    if (event.defaultPrevented) return
    if (disabled) return event.preventDefault()
    // 새 탭으로 여는 클릭은 현재 화면의 쪽을 바꾸지 않는다.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return
    go(target)
  }
  const shared = {
    "aria-disabled": disabled || undefined,
    "data-disabled": disabled ? "" : undefined,
    "aria-current": props["aria-current"],
    className: mergeClassName(css.control, props.className),
    onClick: press,
  }
  // 끝에 도달해도 포커스를 잃지 않도록 disabled 대신 aria-disabled를 쓰고, 링크는 href만 뺀다.
  if (getHref) {
    const link = disabled ? { role: "link", tabIndex: 0 } : { href: getHref(target) }
    return <a {...(props as ComponentPropsWithRef<"a">)} {...shared} {...link} />
  }
  return <button type="button" {...props} {...shared} />
}

export function PaginationLink({ page, children, ...props }: PaginationLinkProps) {
  const { page: current } = usePagination()
  return (
    <PageControl
      data-slot="pagination-link"
      aria-label={page + "쪽"}
      aria-current={page === current ? "page" : undefined}
      {...props}
      page={page}
    >
      {children ?? page}
    </PageControl>
  )
}

function step(slot: string, label: string, icon: ReactNode, target: (state: State) => number) {
  function Step({ children, ...props }: PaginationStepProps) {
    const state = usePagination()
    const page = target(state)
    return (
      <PageControl
        data-slot={slot}
        aria-label={label}
        {...props}
        disabled={props.disabled || page === state.page}
        page={page}
      >
        {children ?? icon}
      </PageControl>
    )
  }
  return Step
}

export const PaginationFirst = step(
  "pagination-first",
  "첫 쪽",
  <ChevronsLeft aria-hidden />,
  () => 1,
)
export const PaginationPrevious = step(
  "pagination-previous",
  "이전 쪽",
  <ChevronLeft aria-hidden />,
  ({ page }) => page - 1,
)
export const PaginationNext = step(
  "pagination-next",
  "다음 쪽",
  <ChevronRight aria-hidden />,
  ({ page }) => page + 1,
)
export const PaginationLast = step(
  "pagination-last",
  "마지막 쪽",
  <ChevronsRight aria-hidden />,
  ({ pageCount }) => pageCount,
)
