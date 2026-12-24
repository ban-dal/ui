/** `YYYY-MM-DD`. 시간대의 영향을 받지 않도록 계산은 모두 UTC 자정으로 한다. */
export type ISODate = string

const DAY = 86_400_000

export function toISO(year: number, month: number, day: number): ISODate {
  const pad = (value: number, length: number) => String(value).padStart(length, "0")
  return pad(year, 4) + "-" + pad(month, 2) + "-" + pad(day, 2)
}

export function parts(date: ISODate) {
  const [year, month, day] = date.split("-").map(Number)
  return { year, month, day }
}

export function toUTC(date: ISODate) {
  const { year, month, day } = parts(date)
  const result = new Date(Date.UTC(2000, month - 1, day))
  // Date.UTC는 0~99년을 1900년대로 바꾸므로 연도는 따로 지정한다.
  result.setUTCFullYear(year, month - 1, day)
  return result
}

const fromUTC = (date: Date) =>
  toISO(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate())

export function isISODate(value: unknown): value is ISODate {
  return (
    typeof value === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    fromUTC(toUTC(value)) === value
  )
}

export const daysInMonth = (year: number, month: number) => {
  const date = new Date(Date.UTC(2000, month, 0))
  date.setUTCFullYear(year, month, 0)
  return date.getUTCDate()
}

export const addDays = (date: ISODate, days: number) =>
  fromUTC(new Date(toUTC(date).getTime() + days * DAY))

/** 1월 31일에 한 달을 더하면 2월 말일이 된다. */
export function addMonths(date: ISODate, months: number) {
  const { year, month, day } = parts(date)
  const index = year * 12 + month - 1 + months
  const nextYear = Math.floor(index / 12)
  const nextMonth = (index % 12) + 1
  return toISO(nextYear, nextMonth, Math.min(day, daysInMonth(nextYear, nextMonth)))
}

export const startOfMonth = (date: ISODate) => date.slice(0, 8) + "01"

export function today() {
  const now = new Date()
  return toISO(now.getFullYear(), now.getMonth() + 1, now.getDate())
}

/** 0은 일요일이다. */
export function firstDayOfWeek(locale: string) {
  type WeekInfo = { firstDay: number }
  const info = new Intl.Locale(locale) as Intl.Locale & {
    getWeekInfo?: () => WeekInfo
    weekInfo?: WeekInfo
  }
  return ((info.getWeekInfo?.() ?? info.weekInfo)?.firstDay ?? 7) % 7
}

/** 달력에 표시할 날짜를 주 단위로 나눈다. `fixed`이면 항상 6주를 채운다. */
export function monthWeeks(month: ISODate, weekStart: number, fixed: boolean) {
  const first = startOfMonth(month)
  const offset = (toUTC(first).getUTCDay() - weekStart + 7) % 7
  const { year, month: number } = parts(first)
  const count = fixed ? 6 : Math.ceil((offset + daysInMonth(year, number)) / 7)
  return Array.from({ length: count }, (_, week) =>
    Array.from({ length: 7 }, (_, day) => addDays(first, week * 7 + day - offset)),
  )
}

export const formatDate = (date: ISODate, locale: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format(toUTC(date))
