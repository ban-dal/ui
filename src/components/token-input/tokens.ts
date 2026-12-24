interface Rules {
  validate?: (token: string) => boolean
  maxTokens?: number
}

/** 쉼표나 줄바꿈으로 나눈 글자를 항목에 더한다. 넣지 못한 글자는 `rest`로 돌려준다. */
export function addTokens(tokens: string[], text: string, { validate, maxTokens }: Rules) {
  const next = [...tokens]
  const rest: string[] = []
  for (const token of text.split(/[,\n\t]/).map((part) => part.trim())) {
    if (!token || next.includes(token)) continue
    if ((maxTokens !== undefined && next.length >= maxTokens) || validate?.(token) === false)
      rest.push(token)
    else next.push(token)
  }
  return { tokens: next, rest: rest.join(", ") }
}
