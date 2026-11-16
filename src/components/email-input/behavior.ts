import { useMemo, useState } from "react"
import { useListMotion } from "../combobox/behavior"
import { emailInputMirrorAddedClassName, emailInputMirrorClassName } from "./styles"
import { defaultEmailDomains, suggestEmails } from "./suggest"
import type { EmailInputProps } from "./types"

function token(name: string, fallback: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback
}

// The running reveal of each input, ended early by a second choice or by typing.
const reveals = new WeakMap<HTMLInputElement, () => void>()

/**
 * Plays when a chosen suggestion completes the address: only the added text fades in and slides 4px from
 * the left into place, while what the user typed stays exactly where it was.
 * A native input can't animate part of its text, so for the length of the animation the input's text turns
 * transparent (its caret stays) and a mirror drawn over it in the same font shows the text instead, with the
 * added part animated. Call it after the input shows the new value. Reduced motion keeps the fade only.
 */
export function revealCompletion(input: HTMLInputElement | null, typed: string) {
  const host = input?.offsetParent
  if (!input || !(host instanceof HTMLElement)) return
  reveals.get(input)?.()

  const value = input.value
  let kept = 0
  while (kept < typed.length && kept < value.length && typed[kept] === value[kept]) kept++
  if (kept === value.length) return

  // Laid over the input's padding box with the same padding and font, so the text lands where the input draws it.
  const style = getComputedStyle(input)
  const mirror = document.createElement("div")
  mirror.className = emailInputMirrorClassName
  Object.assign(mirror.style, {
    left: `${input.offsetLeft + input.clientLeft}px`,
    top: `${input.offsetTop + input.clientTop}px`,
    width: `${input.clientWidth}px`,
    height: `${input.clientHeight}px`,
    paddingLeft: style.paddingLeft,
    paddingRight: style.paddingRight,
    font: style.font,
    letterSpacing: style.letterSpacing,
    color: style.color,
  })
  const line = document.createElement("span")
  line.style.translate = `${-input.scrollLeft}px 0`
  const added = document.createElement("span")
  added.className = emailInputMirrorAddedClassName
  added.textContent = value.slice(kept)
  line.append(value.slice(0, kept), added)
  mirror.append(line)

  host.append(mirror)
  input.style.setProperty("caret-color", style.color)
  input.style.setProperty("color", "transparent")

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
  const keyframes = reduce
    ? [{ opacity: 0 }, { opacity: 1 }]
    : [
        { opacity: 0, translate: "-4px 0" },
        { opacity: 1, translate: "0 0" },
      ]
  const entrance = added.animate(keyframes, {
    // As long as the list's own resizing: the text grows the way the list does.
    duration: Number.parseFloat(token("--transition-duration-resize", "220ms")),
    easing: token("--ease-out", "ease-out"),
  })

  const end = () => {
    if (reveals.get(input) !== end) return
    reveals.delete(input)
    input.removeEventListener("input", end)
    input.style.removeProperty("color")
    input.style.removeProperty("caret-color")
    mirror.remove()
  }
  reveals.set(input, end)
  // Typing mid-animation shows the input's own text at once; the mirror would show the old text.
  input.addEventListener("input", end)
  entrance.onfinish = end
  entrance.oncancel = end
}

/**
 * The text, its suggestions and whether the list shows, shared by both wrappers.
 * The libraries keep their popup open (with an empty message) when nothing matches; here the list only
 * shows while it has a suggestion, so an address on another domain is typed with nothing in the way.
 * `requestOpen` is what the library asked for (typing opens, Escape and blur close); `open` is what shows.
 */
export function useEmailSuggestions({ value, defaultValue, onValueChange, domains = defaultEmailDomains }: EmailInputProps) {
  const [uncontrolledText, setUncontrolledText] = useState(defaultValue ?? "")
  const text = value ?? uncontrolledText
  const setText = (next: string) => {
    setUncontrolledText(next)
    onValueChange?.(next)
  }

  const suggestions = useMemo(() => suggestEmails(text, domains), [text, domains])
  const [requested, setRequested] = useState(false)
  const open = requested && suggestions.length > 0
  const motion = useListMotion(suggestions)

  // The list also closes when the last suggestion stops matching, which no library event reports.
  // Adjusting state while rendering, React's pattern for state that follows other state.
  const [reportedOpen, setReportedOpen] = useState(open)
  if (reportedOpen !== open) {
    setReportedOpen(open)
    motion.onOpenChange(open)
  }

  return { text, setText, suggestions, open, requestOpen: setRequested, setPopup: motion.setPopup, leaving: motion.leaving, settle: motion.settle }
}
