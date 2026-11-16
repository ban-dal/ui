import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { labelMatches } from "./match"

function token(name: string, fallback: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback
}

/**
 * Plays when a choice writes its label into the input: the text settles 4px down into place while it fades in.
 * Only on a committed choice, never while typing. Reduced motion keeps the fade and drops the movement.
 * WAAPI rather than a class, so a second choice mid-animation simply restarts it.
 */
export function animateCommittedText(input: HTMLInputElement | null) {
  if (!input) return
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
  const keyframes = reduce
    ? [{ opacity: 0 }, { opacity: 1 }]
    : [
        { opacity: 0, transform: "translateY(4px)" },
        { opacity: 1, transform: "none" },
      ]
  input.animate(keyframes, {
    duration: Number.parseFloat(token("--transition-duration-tooltip", "150ms")),
    easing: token("--ease-out", "ease-out"),
  })
}

/**
 * Filters and marks from the input's live text, which includes a Hangul syllable still being composed,
 * so "ㄱㅇ" narrows the list before its last letter is finished. Base UI's own filter waits for each
 * syllable to commit. While the input just shows the chosen label, every option stays and nothing is
 * marked, so reopening the list shows the full list.
 */
export function useComboboxSearch<T extends { label: string }>(options: readonly T[], selectedLabel: string | undefined) {
  const [text, setText] = useState(selectedLabel ?? "")
  const query = text === selectedLabel ? "" : text
  const visibleOptions = useMemo(() => options.filter((option) => labelMatches(option.label, query)), [options, query])
  return { text, setText, query, visibleOptions }
}

const RESIZE = "combobox-list-resize"
const MOVE = "combobox-row-move"
const ENTER = "combobox-row-enter"

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches
const listDuration = () => Number.parseFloat(token("--transition-duration-resize", "150ms"))

/**
 * Eases the list between heights when filtering changes how many options it shows, instead of jumping.
 * On a change (before paint) the popup is pinned at the height it is drawn at now, mid-resize included, so
 * fast typing retargets smoothly. A frame later, once the libraries' own late updates have landed (ui-sdk
 * shows its empty message after React renders), the pin comes off and the popup eases to its natural height.
 * Not a ResizeObserver: resizing the popup inside one re-triggers the libraries' positioning observers in
 * the same frame. `interpolate-size` can't do this either: the height stays `auto` while the content changes.
 * The popup clips and the list inside it scrolls with its own cap, so no scrollbar flashes.
 */
function useListResize(popup: HTMLElement | null, open: boolean, content: unknown) {
  const lastHeight = useRef<number | null>(null)
  const frame = useRef(0)

  useLayoutEffect(() => {
    if (!popup || !open) {
      lastHeight.current = null
      return
    }
    const running = popup.getAnimations().filter((animation) => animation.id === RESIZE)
    const pinned = popup.style.height !== ""
    const from = running.length > 0 || pinned ? popup.offsetHeight : lastHeight.current
    for (const animation of running) animation.cancel()
    if (from) popup.style.setProperty("height", `${from}px`)

    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      popup.style.removeProperty("height")
      const to = popup.offsetHeight
      lastHeight.current = to
      if (!from || !to || from === to || reducedMotion()) return
      const animation = popup.animate([{ height: `${from}px` }, { height: `${to}px` }], {
        duration: listDuration(),
        easing: token("--ease-out", "ease-out"),
      })
      animation.id = RESIZE
    })
  }, [popup, open, content])

  useEffect(() => () => cancelAnimationFrame(frame.current), [])
}

/** A row that just left the list, drawn where it was while it fades out. */
export interface LeavingRow<T> {
  key: number
  option: T
  top: number
  height: number
}

let leavingKey = 0

// Rows are found by data-option, which both wrappers set to the option's value.
function rowsIn(popup: HTMLElement) {
  return new Map([...popup.querySelectorAll<HTMLElement>("[data-option]")].map((row) => [row.dataset.option!, row]))
}

// How far a row is drawn from where it is laid out, while it slides.
function shiftOf(row: HTMLElement) {
  return Number.parseFloat(getComputedStyle(row).translate.split(" ")[1] ?? "0") || 0
}

// Top of an element as drawn inside the popup's padding box, the coordinates an absolutely positioned child uses.
function topIn(popup: HTMLElement, element: HTMLElement) {
  return element.getBoundingClientRect().top - popup.getBoundingClientRect().top - popup.clientTop
}

interface Placed {
  offset: number
  height: number
}

/** Where the list was when the rows were last measured, and where each row sat in its content. */
interface Snapshot {
  rows: Map<string, Placed>
  listTop: number
  viewHeight: number
}

/**
 * Motion for a filtered list, on top of the height easing:
 * - rows that stay slide from where they were to where they are (FLIP), so the text never jumps;
 * - rows that leave are returned as `leaving` for the wrapper to draw where they were while they fade out,
 *   outside the listbox, since the libraries remove them at once;
 * - rows that arrive fade and rise in (`@starting-style` in the module for new rows, WAAPI for rows that
 *   were in the list but scrolled out of view).
 *
 * Only what the user saw moves. A row slides only if it was in view, and only while the list is neither
 * scrolled nor scrollable afterwards: a slide inside a scrolled list moves rows the user never saw, and its
 * transform would stretch the list's scroll area, letting a library scroll the list mid-slide. A row that
 * moves more than two rows, or any row while the list is scrolled, crossfades instead: its old place fades
 * out like a leaving row and it fades in where it is. While rows move and everything fits, the list can't
 * scroll (`overflow-y: clip`). Leaving copies are drawn only for rows that were in view.
 *
 * All of it lasts as long as the height easing. Under reduced motion nothing moves; only the fades remain.
 * Pass `onOpenChange` to the library's root and `setPopup` as the popup's ref.
 */
export function useListMotion<T extends { value: string }>(visible: readonly T[]) {
  const [open, setOpen] = useState(false)
  const [popup, setPopup] = useState<HTMLElement | null>(null)
  const [leaving, setLeaving] = useState<LeavingRow<T>[]>([])
  const snapshot = useRef<Snapshot | null>(null)
  const scrollTop = useRef(0)
  const shown = useRef(visible)

  useListResize(popup, open, visible)

  // The scroll position right before a change; reading it after the change could see it already clamped.
  useEffect(() => {
    const list = popup?.querySelector<HTMLElement>("[role=listbox]")
    if (!list || !open) return
    const onScroll = () => {
      scrollTop.current = list.scrollTop
    }
    onScroll()
    list.addEventListener("scroll", onScroll, { passive: true })
    return () => list.removeEventListener("scroll", onScroll)
  }, [popup, open])

  useLayoutEffect(() => {
    const before = shown.current
    shown.current = visible
    const list = popup?.querySelector<HTMLElement>("[role=listbox]")
    if (!popup || !list || !open) {
      snapshot.current = null
      return
    }

    const previous = snapshot.current
    const wasScrolled = scrollTop.current
    const inView = (row: Placed) => !!previous && row.offset + row.height > wasScrolled && row.offset < wasScrolled + previous.viewHeight
    const drawnAt = (row: Placed) => (previous ? previous.listTop + row.offset - wasScrolled : 0)

    // Settle running motion first, keeping where each row is drawn now so a new slide starts from there.
    const rows = rowsIn(popup)
    const shifts = new Map([...rows].map(([value, row]) => [value, shiftOf(row)]))
    for (const row of rows.values()) {
      for (const animation of row.getAnimations()) if (animation.id === MOVE || animation.id === ENTER) animation.cancel()
    }

    const animate = !reducedMotion()
    const fits = list.scrollTop === 0 && list.scrollHeight <= list.clientHeight + 1
    const canSlide = animate && wasScrolled === 0 && fits
    const easing = token("--ease-out", "ease-out")
    const moving: Animation[] = []
    const enter = (row: HTMLElement) => {
      const entrance = row.animate(
        animate ? [{ opacity: 0, translate: "0 4px" }, { opacity: 1, translate: "0 0" }] : [{ opacity: 0 }, { opacity: 1 }],
        { duration: listDuration(), easing },
      )
      entrance.id = ENTER
      moving.push(entrance)
    }
    // Rows the user saw that move too far to slide: their old place fades out like a leaving row.
    const crossfaded: T[] = []

    for (const [value, row] of rows) {
      const old = previous?.rows.get(value)
      if (!old) continue // a new row: the CSS entrance runs
      if (!inView(old)) {
        // In the list before but out of view: it arrives like a new row.
        enter(row)
        continue
      }
      const delta = drawnAt(old) + (shifts.get(value) ?? 0) - topIn(popup, row)
      if (Math.abs(delta) < 0.5) continue
      // A slide reads as the same row moving only over a short distance; farther, a row crossing the
      // list draws the eye away from the results, so it fades out where it was and in where it is.
      if (canSlide && Math.abs(delta) <= old.height * 2) {
        const slide = row.animate([{ translate: `0 ${delta}px` }, { translate: "0 0" }], { duration: listDuration(), easing })
        slide.id = MOVE
        moving.push(slide)
        continue
      }
      const option = visible.find((candidate) => candidate.value === value)
      if (option) crossfaded.push(option)
      enter(row)
    }

    // A moving row's transform stretches the list's scroll area. While everything fits, keep the list from
    // scrolling until the rows settle, or a library scrolling the highlight into view would nudge it.
    if (moving.length > 0 && fits) {
      list.style.setProperty("overflow-y", "clip")
      void Promise.allSettled(moving.map((animation) => animation.finished)).then(() => {
        const still = [...list.querySelectorAll<HTMLElement>("[data-option]")].some((row) =>
          row.getAnimations().some((animation) => animation.id === MOVE || animation.id === ENTER),
        )
        if (!still) list.style.removeProperty("overflow-y")
      })
    }

    const gone = [...before.filter((option) => !rows.has(option.value)), ...crossfaded].flatMap((option) => {
      const old = previous?.rows.get(option.value)
      return old && inView(old) ? [{ option, top: drawnAt(old), height: old.height }] : []
    })
    if (gone.length > 0) {
      // Measured from the DOM before paint, so it can't be derived during render.
      // oxlint-disable-next-line react/set-state-in-effect
      setLeaving((current) => [...current, ...gone.map((row) => ({ key: ++leavingKey, ...row }))])
    }

    // Where each row is laid out in the list's content, without the slide that just started.
    const listRect = list.getBoundingClientRect()
    snapshot.current = {
      rows: new Map(
        [...rows].map(([value, row]) => [
          value,
          { offset: row.getBoundingClientRect().top - listRect.top + list.scrollTop - shiftOf(row), height: row.offsetHeight },
        ]),
      ),
      listTop: topIn(popup, list),
      viewHeight: list.clientHeight,
    }
    scrollTop.current = list.scrollTop
  }, [popup, open, visible])

  const settle = (key: number) => setLeaving((current) => current.filter((row) => row.key !== key))
  const onOpenChange = (next: boolean) => {
    setOpen(next)
    if (!next) setLeaving([])
  }

  return { onOpenChange, setPopup, leaving, settle }
}
