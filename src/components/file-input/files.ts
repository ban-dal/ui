export type RejectionReason = "type" | "size" | "count" | "invalid"

interface Rules {
  accept?: string
  maxSize?: number
  maxFiles: number
  validate?: (file: File) => string | null | undefined
}
export interface Rejection {
  file: File
  reason: RejectionReason
  message?: string
}

/** 끌어다 놓은 파일에는 input의 accept가 적용되지 않아 같은 규칙으로 직접 검사한다. */
export function acceptsFile(file: Pick<File, "name" | "type">, accept?: string) {
  const rules = (accept ?? "")
    .split(",")
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean)
  if (!rules.length) return true
  const name = file.name.toLowerCase()
  const type = file.type.toLowerCase()
  return rules.some((rule) => {
    if (rule.startsWith(".")) return name.endsWith(rule)
    if (rule.endsWith("/*")) return type.startsWith(rule.slice(0, -1))
    return type === rule
  })
}

const isSame = (a: File, b: File) =>
  a.name === b.name && a.size === b.size && a.lastModified === b.lastModified

/** 새 파일을 기존 목록에 더한다. 하나만 받을 때는 새 파일로 바꾼다. */
export function addFiles(current: File[], incoming: File[], rules: Rules) {
  const files = rules.maxFiles === 1 && incoming.length ? [] : [...current]
  const rejected: Rejection[] = []
  for (const file of incoming) {
    if (files.some((item) => isSame(item, file))) continue
    const message = rules.validate?.(file)
    if (!acceptsFile(file, rules.accept)) rejected.push({ file, reason: "type" })
    else if (rules.maxSize !== undefined && file.size > rules.maxSize)
      rejected.push({ file, reason: "size" })
    else if (message) rejected.push({ file, reason: "invalid", message })
    else if (files.length >= rules.maxFiles) rejected.push({ file, reason: "count" })
    else files.push(file)
  }
  // 하나만 받는데 새 파일이 모두 거부되면 기존 파일을 지우지 않는다.
  return { files: files.length ? files : current, rejected }
}

export function formatFileSize(bytes: number) {
  const units = ["B", "KB", "MB", "GB"]
  let size = bytes
  let unit = 0
  while (size >= 1000 && unit < units.length - 1) {
    size /= 1000
    unit++
  }
  return new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 1 }).format(size) + units[unit]
}
