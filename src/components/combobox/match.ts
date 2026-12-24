import { canBeChoseong, disassemble, disassembleToGroups } from "es-hangul"

/** Where a query matched a label, in the label's string indices. `end` is exclusive. */
export interface MatchRange {
  start: number
  end: number
}

const isSyllable = (char: string) => char >= "가" && char <= "힣"

// Splits each label character into the units a query is compared against:
// a Hangul syllable into its jamo, anything else into its lowercase self.
function labelUnits(label: string) {
  const units: string[] = []
  const owners: number[] = []
  const starts: number[] = []
  for (let index = 0; index < label.length; index++) {
    const char = label[index]
    const parts = isSyllable(char)
      ? disassembleToGroups(char)[0]
      : [...disassemble(char.toLocaleLowerCase())]
    starts.push(units.length)
    for (const part of parts) {
      units.push(part)
      owners.push(index)
    }
  }
  return { units, owners, starts }
}

/**
 * Compares jamo rather than syllables, so a query stays matched while it is being typed:
 * "간" on its way to "가나" matches "가나다", because ㄱㅏㄴ is how ㄱㅏ|ㄴㅏ starts.
 * The match must start at a character, and its range covers every character it touches.
 */
function matchJamo(label: string, query: string): MatchRange | null {
  const wanted = [...disassemble(query.toLocaleLowerCase())]
  const { units, owners, starts } = labelUnits(label)
  for (const start of starts) {
    if (start + wanted.length > units.length) break
    if (wanted.every((unit, offset) => units[start + offset] === unit)) {
      return { start: owners[start], end: owners[start + wanted.length - 1] + 1 }
    }
  }
  return null
}

/** Initial consonants only, like "ㅅㅇ" for "서울". Spaces are ignored in both the label and the query. */
function matchChoseong(label: string, query: string): MatchRange | null {
  const wanted = [...query.replace(/\s/g, "")]
  if (wanted.length === 0 || !wanted.every(canBeChoseong)) return null

  const syllables: { index: number; choseong: string | null }[] = []
  for (let index = 0; index < label.length; index++) {
    const char = label[index]
    if (/\s/.test(char)) continue
    syllables.push({ index, choseong: isSyllable(char) ? disassembleToGroups(char)[0][0] : null })
  }
  for (let start = 0; start + wanted.length <= syllables.length; start++) {
    if (wanted.every((choseong, offset) => syllables[start + offset].choseong === choseong)) {
      return { start: syllables[start].index, end: syllables[start + wanted.length - 1].index + 1 }
    }
  }
  return null
}

/** The first place `query` matches `label`, by letters or jamo, then by Hangul initial consonants. */
export function matchLabel(label: string, query: string): MatchRange | null {
  const trimmed = query.trim()
  if (trimmed === "") return null
  return matchJamo(label, trimmed) ?? matchChoseong(label, trimmed)
}

/** Whether `label` stays in the list for `query`. An empty query keeps everything. */
export function labelMatches(label: string, query: string) {
  return query.trim() === "" || matchLabel(label, query) !== null
}
