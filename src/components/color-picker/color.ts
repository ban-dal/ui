/** 색상 0–360, 나머지는 0–1 */
export interface HSVA {
  h: number
  s: number
  v: number
  a: number
}

const byte = (value: number) =>
  Math.round(Math.min(1, Math.max(0, value)) * 255)
    .toString(16)
    .padStart(2, "0")

/** `#rgb`, `#rgba`, `#rrggbb`, `#rrggbbaa`를 읽는다. `#`은 생략할 수 있고 잘못된 값이면 null이다. */
export function parseHex(text: string): HSVA | null {
  const match = /^#?([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i.exec(text.trim())
  if (!match) return null
  const hex = match[1].length < 6 ? match[1].replace(/./g, "$&$&") : match[1]
  const [r, g, b, a = 1] = hex.match(/../g)!.map((pair) => Number.parseInt(pair, 16) / 255)
  const v = Math.max(r, g, b)
  const chroma = v - Math.min(r, g, b)
  let h = 0
  if (chroma) {
    if (v === r) h = ((g - b) / chroma + 6) % 6
    else if (v === g) h = (b - r) / chroma + 2
    else h = (r - g) / chroma + 4
  }
  return { h: h * 60, s: v ? chroma / v : 0, v, a }
}

/** 불투명하면 `#rrggbb`, 투명도가 있으면 `#rrggbbaa`로 쓴다. */
export function toHex({ h, s, v, a }: HSVA) {
  const channel = (offset: number) => {
    const k = (offset + h / 60) % 6
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1))
  }
  const alpha = byte(a)
  return (
    "#" + byte(channel(5)) + byte(channel(3)) + byte(channel(1)) + (alpha === "ff" ? "" : alpha)
  )
}
