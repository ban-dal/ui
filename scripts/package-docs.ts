import { readFileSync } from "node:fs"
import type { Plugin } from "vite"
import { catalog } from "../src/catalog.ts"

const read = (path: string) => readFileSync(path, "utf8").trim()
export const publicSnippet = (source: string) =>
  source.replaceAll('"../index"', '"@ban-dal/ui"').trim()
const block = (lang: string, source: string) => ["```" + lang, source, "```"].join("\n")

type Prop = [part: string, name: string, type: string]

function formatApi(rows: Prop[]) {
  const parts = new Map<string, string[]>()
  for (const [part, name, type] of rows) {
    if (!parts.has(part)) parts.set(part, [])
    parts.get(part)!.push(`${name}: ${type}`)
  }
  return Array.from(
    parts,
    ([part, props]) => `### ${part}\n\n${block("ts", props.join("\n"))}`,
  ).join("\n\n")
}

export function packageDocs(): Plugin {
  return {
    name: "package-docs",
    apply: "build",
    generateBundle() {
      const api: Record<string, Prop[]> = JSON.parse(read("src/api.generated.json"))
      const emit = (path: string, source: string) =>
        this.emitFile({ type: "asset", fileName: "docs/" + path, source: source + "\n" })

      const links = catalog.map(([title, id, description, keyboard]) => {
        if (!api[id]?.length) this.error(`Missing API documentation for ${id}`)
        const path = `components/${id}.md`
        const example = publicSnippet(read(`src/examples/${id}.tsx`))
        emit(
          path,
          [
            "# " + title,
            description,
            "## 키보드와 접근성",
            keyboard,
            "## 사용법",
            block("tsx", example),
            "## API",
            "속성명 뒤의 `?`는 선택 사항입니다.",
            formatApi(api[id]),
          ].join("\n\n"),
        )
        return `- [${title}](./${path}) — ${description}`
      })

      emit(
        "README.md",
        [
          "# @ban-dal/ui",
          "React 19 이상에서 사용합니다. 아래 목록에서 필요한 컴포넌트 문서를 열어 예제와 API를 확인하세요. 자세한 타입은 [공개 타입 선언](../index.d.ts)에서 확인할 수 있습니다.",
          "## 앱 설정",
          "앱 진입점에서 스타일을 한 번만 불러옵니다. 글꼴은 앱에서 상속하며 Tailwind 설치는 필요하지 않습니다.",
          block("tsx", read("docs/snippets/save.tsx")),
          "기본 테마는 시스템 설정을 따릅니다. 문서 루트의 `color-scheme`으로 `light` 또는 `dark`를 지정할 수 있습니다. 키보드 포커스를 표시하고 동작 줄이기 설정을 존중하세요.",
          "## 컴포넌트",
          links.join("\n"),
        ].join("\n\n"),
      )
    },
  }
}
