import { readFileSync } from "node:fs"
import type { Plugin } from "vite"
import { catalog } from "../src/catalog.ts"
import { content, examplesFor, byId, examplePath } from "../src/docs/content.ts"
import { pages } from "../src/docs/guides.ts"

const read = (path: string) => readFileSync(path, "utf8").trim()
export const publicSnippet = (source: string) =>
  source
    .replaceAll('"../../index"', '"@ban-dal/ui"')
    .replaceAll('"../index"', '"@ban-dal/ui"')
    .trim()
const block = (lang: string, source: string) => ["```" + lang, source, "```"].join("\n")
const example = (path: string) => block("tsx", publicSnippet(read(examplePath(path))))
const related = (ids: string[]) =>
  ids
    .map((id) =>
      byId[id]
        ? "[" + byId[id][0] + "](../components/" + id + ".md)"
        : id === "components"
          ? "[전체 보기](../README.md)"
          : "[" + pages[id].title + "](../guides/" + id + ".md)",
    )
    .join(" · ")

function formatApi(rows: string[][]) {
  const parts = new Map<string, string[]>()
  for (const [part, name, type, description, initial] of rows) {
    if (!parts.has(part)) parts.set(part, [])
    parts
      .get(part)!
      .push(
        "- `" +
          name +
          "` · `" +
          type +
          "`" +
          (initial ? " (기본값 `" + initial + "`)" : "") +
          "\n  " +
          description,
      )
  }
  return Array.from(parts, ([part, props]) => "### " + part + "\n\n" + props.join("\n")).join(
    "\n\n",
  )
}
export function packageDocs(): Plugin {
  return {
    name: "package-docs",
    apply: "build",
    generateBundle() {
      const api: Record<string, { rows: string[][]; tree: string }> = JSON.parse(
        read("src/api.generated.json"),
      )
      const emit = (path: string, parts: string[]) =>
        this.emitFile({
          type: "asset",
          fileName: "docs/" + path,
          source: parts.filter(Boolean).join("\n\n") + "\n",
        })
      const links = catalog.map(([title, id, description, keyboard]) => {
        const { rows, tree } = api[id]
        if (!rows.length) this.error("Missing API for " + id)
        const [usage, refs, keys] = content[id]
        const path = "components/" + id + ".md"
        emit(path, [
          "# " + title,
          description,
          "## 사용법",
          usage,
          example(id),
          tree ? "## 구성 요소\n\n" + block("text", tree) : "",
          "## 예제",
          ...examplesFor(id).flatMap(({ label, path }) => ["### " + label, example(path)]),
          "## 키보드와 접근성",
          keyboard,
          keys &&
            keys
              .split(";")
              .map((k) => "- " + k.replace("|", " — "))
              .join("\n"),
          "## API",
          "속성명 뒤의 `?`는 선택 사항입니다.",
          formatApi(rows),
          "## 관련 문서",
          related(refs.split(" ")),
        ])
        return "- [" + title + "](./" + path + ") — " + description
      })
      const guides = Object.entries(pages).map(([id, page]) => {
        emit("guides/" + id + ".md", [
          "# " + page.title,
          page.summary,
          ...page.sections.flatMap(([title, text, file]) => [
            "## " + title,
            text,
            file ? block(file.split(".")[1], read("docs/snippets/" + file)) : "",
          ]),
          page.example ? example(page.example) : "",
          "## 관련 문서",
          related(page.links),
        ])
        return "- [" + page.title + "](./guides/" + id + ".md)"
      })
      emit("README.md", [
        "# @ban-dal/ui",
        "React 19 이상에서 사용합니다. 자세한 타입은 [공개 타입 선언](../index.d.ts)에서 확인하세요.",
        "## 앱 설정",
        "앱 진입점에서 스타일을 한 번만 불러옵니다. 글꼴은 앱에서 상속하며 Tailwind 설치는 필요하지 않습니다.",
        block("tsx", read("docs/snippets/save.tsx")),
        "기본 테마는 시스템 설정을 따릅니다. 문서 루트의 color-scheme으로 light 또는 dark를 지정할 수 있습니다. 키보드 포커스를 표시하고 동작 줄이기 설정을 존중하세요.",
        "## 가이드와 패턴",
        guides.join("\n"),
        "## 컴포넌트",
        links.join("\n"),
      ])
    },
  }
}
