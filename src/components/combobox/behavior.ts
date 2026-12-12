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
 */
export function useComboboxSearch<T extends { label: string }>(
  options: readonly T[],
  selectedLabel: string | undefined,
) {
  const [text, setText] = useState(selectedLabel ?? "")
  const query = text === selectedLabel ? "" : text
  const visibleOptions = useMemo(
    () => options.filter((option) => labelMatches(option.label, query)),
    [options, query],
  )
  return { text, setText, query, visibleOptions }
}
