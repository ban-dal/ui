import { useMemo, useState } from "react"
import { labelMatches } from "./match"

function token(name: string, fallback: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback
}

/**
 * Plays when a choice writes its label into the input: the text settles 4px down into place while it fades in.
 * Only on a committed choice, never while typing. Skip motion when requested.
 * WAAPI rather than a class, so a second choice mid-animation simply restarts it.
 */
export function animateCommittedText(input: HTMLInputElement | null) {
  if (!input || matchMedia("(prefers-reduced-motion: reduce)").matches) return
  const keyframes = [
    { opacity: 0, transform: "translateY(4px)" },
    { opacity: 1, transform: "none" },
  ]
  const animation = input.animate(keyframes, {
    duration: Number.parseFloat(token("--transition-duration-tooltip", "150ms")),
    easing: token("--ease-out", "ease-out"),
  })
  const cancel = () => animation.cancel()
  input.addEventListener("input", cancel, { once: true })
  animation.onfinish = animation.oncancel = () => input.removeEventListener("input", cancel)
}

/**
 * Filters and marks from the input's live text, which includes a Hangul syllable still being composed,
 * so "ㄱㅇ" narrows the list before its last letter is finished. Base UI's own filter waits for each
 * syllable to commit. While the input just shows the chosen label, every option stays and nothing is
 * marked, so reopening the list shows the full list.
 *
 * `selectedLabel` is "" when nothing is chosen and undefined while the chosen option isn't loaded yet.
 */
export function useComboboxSearch<T extends { label: string }>(
  options: readonly T[],
  selectedLabel: string | undefined,
) {
  const [text, setText] = useState(selectedLabel ?? "")
  // 앱에서 값을 바꾸거나 옵션을 나중에 불러오면 입력창도 새로 선택된 이름으로 바꾼다.
  const [shownLabel, setShownLabel] = useState(selectedLabel)
  if (shownLabel !== selectedLabel) {
    setShownLabel(selectedLabel)
    if (selectedLabel !== undefined) setText(selectedLabel)
  }
  const query = text === selectedLabel ? "" : text
  const visibleOptions = useMemo(
    () => options.filter((option) => labelMatches(option.label, query)),
    [options, query],
  )
  return { text, setText, query, visibleOptions }
}
