/** Well-known Korean mail domains, offered while an address is typed. */
export const defaultEmailDomains = [
  "naver.com",
  "gmail.com",
  "daum.net",
  "hanmail.net",
  "kakao.com",
] as const

export interface EmailSuggestion {
  /** The whole address, which is what choosing it puts in the field. */
  value: string
  label: string
}

/**
 * Completes the domain of an address being typed: "kim@" suggests every domain, "kim@na" the ones starting
 * with "na". Typing "@" is what asks for a domain, so the local part alone suggests nothing and the list
 * stays out of the way while it is typed. Nothing is suggested without a local part, after a second "@", or
 * once the text is already a suggested address. A domain outside the list simply gets no suggestion, so it
 * stays as typed: the field accepts any address.
 */
export function suggestEmails(text: string, domains: readonly string[]): EmailSuggestion[] {
  const at = text.indexOf("@")
  if (at === -1) return []
  const local = text.slice(0, at)
  const typedDomain = text.slice(at + 1).toLowerCase()
  if (local.trim() === "" || /\s/.test(local) || typedDomain.includes("@")) return []
  const matches = domains.filter((domain) => domain.toLowerCase().startsWith(typedDomain))
  if (matches.some((domain) => domain.toLowerCase() === typedDomain)) return []
  return matches.map((domain) => ({ value: `${local}@${domain}`, label: `${local}@${domain}` }))
}
