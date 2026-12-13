import { Fragment, lazy, Suspense, useState, useEffect, useRef, type ComponentType } from "react"
import {
  Layers,
  Search,
  Moon,
  Sun,
  Menu,
  X,
  Check,
  Copy,
  ArrowRight,
  ArrowLeft,
  Box,
  BookOpen,
  Keyboard,
} from "lucide-react"
import { catalog } from "./catalog"
import api from "./api.generated.json"
import "./App.css"
const demos = Object.fromEntries(
  Object.entries(import.meta.glob<{ default: ComponentType }>("./examples/*.tsx")).map(
    ([key, load]) => [key, lazy(load)],
  ),
)
type Snippet = [text: string, light: string, dark: string][][]
const sources = import.meta.glob<Snippet>(["./examples/*.tsx", "../docs/snippets/*"], {
  query: "?snippet",
  import: "default",
  eager: true,
})
const groups = [
  ["입력과 선택", 0, 17],
  ["탐색과 구조", 17, 21],
  ["오버레이", 21, 26],
  ["피드백과 표시", 26, 29],
  ["날짜와 편집", 29, catalog.length],
] as const
function Code({ lines }: { lines: Snippet }) {
  const [done, setDone] = useState(false)
  const ref = useRef<HTMLPreElement>(null)
  return (
    <div className="snippet">
      <button
        aria-label={done ? "복사 완료" : "코드 복사"}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(ref.current!.textContent)
            setDone(true)
            setTimeout(() => setDone(false), 1400)
          } catch {
            if (ref.current) window.getSelection()?.selectAllChildren(ref.current)
          }
        }}
      >
        {done ? <Check /> : <Copy />}
      </button>
      <pre ref={ref} tabIndex={0}>
        <code>
          {lines.map((line, i) => (
            <Fragment key={i}>
              {i > 0 && "\n"}
              {line.map(([text, light, dark], j) => (
                <span key={j} style={{ color: "light-dark(" + light + ", " + dark + ")" }}>
                  {text}
                </span>
              ))}
            </Fragment>
          ))}
        </code>
      </pre>
    </div>
  )
}
function ApiTables({ rows }: { rows: string[][] }) {
  const parts = new Map<string, string[][]>()
  for (const row of rows) {
    const part = row[0]
    if (!parts.has(part)) parts.set(part, [])
    parts.get(part)!.push(row)
  }
  return (
    <div className="api">
      {[...parts].map(([part, props]) => (
        <table key={part}>
          {parts.size > 1 && <caption>{part}</caption>}
          <thead>
            <tr>
              <th scope="col">속성</th>
              <th scope="col">타입</th>
            </tr>
          </thead>
          <tbody>
            {props.map(([, prop, type], i) => (
              <tr key={i}>
                <td>
                  <code>{prop}</code>
                </td>
                <td>{type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
  )
}

function Setup() {
  return (
    <>
      <div className="crumb">시작하기</div>
      <h1>Graphite</h1>
      <p className="lead">React 19 이상에서 사용하는 ui-sdk 기반 컴포넌트 라이브러리입니다.</p>
      <h2>패키지 설치</h2>
      <p>저장소에서 빌드하고 로컬 패키지를 만듭니다.</p>
      <Code lines={sources["../docs/snippets/build.sh"]} />
      <p>생성한 파일을 앱으로 복사한 뒤 설치합니다.</p>
      <Code lines={sources["../docs/snippets/install.sh"]} />
      <h2>첫 번째 버튼</h2>
      <p>앱 진입점에서 스타일을 한 번 불러오세요. 글꼴은 앱에서 상속합니다.</p>
      <Code lines={sources["../docs/snippets/save.tsx"]} />
      <h2>테마와 접근성</h2>
      <p>
        기본값은 시스템 색상 모드입니다. 문서 루트의 color-scheme을 light 또는 dark로 설정해 변경할
        수 있습니다. 키보드 포커스는 항상 표시하고 동작 줄이기 설정을 존중합니다.
      </p>
      <a href="#button">Button 살펴보기 →</a>
    </>
  )
}
export default function App() {
  const [route, setRoute] = useState(location.hash.slice(1) || "button")
  const [night, setNight] = useState(() =>
    localStorage.getItem("graphite.theme")
      ? localStorage.getItem("graphite.theme") === "dark"
      : matchMedia("(prefers-color-scheme:dark)").matches,
  )
  const [search, setSearch] = useState("")
  const [open, setOpen] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const main = useRef<HTMLElement>(null)
  useEffect(() => {
    const change = () => {
      setRoute(location.hash.slice(1) || "button")
      setOpen(false)
      setSearch("")
      window.scrollTo(0, 0)
      main.current?.focus({ preventScroll: true })
    }
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault()
        setOpen(true)
        requestAnimationFrame(() => searchRef.current?.focus())
      }
      if (e.key === "Escape" && open) {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener("hashchange", change)
    window.addEventListener("keydown", key)
    return () => {
      window.removeEventListener("hashchange", change)
      window.removeEventListener("keydown", key)
    }
  }, [open])
  useEffect(() => {
    document.documentElement.style.colorScheme = night ? "dark" : "light"
  }, [night])
  const index = Math.max(
    0,
    catalog.findIndex((x) => x[1] === route),
  )
  const [title, id, description, keyboard] = catalog[index]
  const key = "./examples/" + id + ".tsx"
  const Example = demos[key]
  const start = route === "start"
  const matches = catalog.filter(([n, s, d]) =>
    (n + " " + s + " " + d).toLowerCase().includes(search.trim().toLowerCase()),
  )
  useEffect(() => {
    document.title = (start ? "시작하기" : title) + " · Graphite"
  }, [title, start])
  return (
    <div className="docs">
      <a
        className="skip"
        href="#content"
        onClick={(e) => {
          e.preventDefault()
          main.current?.focus()
        }}
      >
        본문으로 이동
      </a>
      <header className="top">
        <button
          ref={toggleRef}
          className="mobileMenu"
          aria-label="문서 메뉴"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <a className="brand" href="#start">
          <Layers />
          Graphite
        </a>
        <span className="version">v0.1.0</span>
        <div className="space" />
        <a href="#start">시작하기</a>
        <button
          aria-label={night ? "라이트 모드" : "다크 모드"}
          onClick={() => {
            localStorage.setItem("graphite.theme", night ? "light" : "dark")
            setNight(!night)
          }}
        >
          {night ? <Sun /> : <Moon />}
        </button>
      </header>
      <div className="layout">
        <nav aria-label="컴포넌트" className={open ? "opened" : ""}>
          <div className="search">
            <Search />
            <input
              type="search"
              ref={searchRef}
              aria-label="컴포넌트 검색"
              placeholder="검색"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && matches[0]) {
                  location.hash = matches[0][1]
                  setOpen(false)
                  setSearch("")
                }
              }}
            />
            <kbd>Ctrl K</kbd>
          </div>
          <a href="#start" aria-current={start ? "page" : undefined} onClick={() => setOpen(false)}>
            <BookOpen />
            시작하기
          </a>
          {groups.map(([name, a, b]) => {
            const rows = catalog.slice(a, b).filter((row) => matches.includes(row))
            return rows.length ? (
              <div key={name}>
                <strong>{name}</strong>
                {rows.map(([n, s]) => (
                  <a
                    href={"#" + s}
                    key={s}
                    aria-current={!start && s === id ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {n}
                  </a>
                ))}
              </div>
            ) : null
          })}
          {!matches.length && <p>검색 결과가 없습니다.</p>}
        </nav>
        <main id="content" ref={main} tabIndex={-1} key={route}>
          {start ? (
            <Setup />
          ) : (
            <>
              <div className="crumb">
                <Box />
                Components <span>/</span> {groups.find(([, a, b]) => index >= a && index < b)?.[0]}
              </div>
              <h1>{title}</h1>
              <p className="lead">{description}</p>
              <section className="preview" aria-label={title + " 예제"}>
                <div className="demo">
                  <Suspense fallback={<span aria-busy="true">불러오는 중…</span>}>
                    <Example />
                  </Suspense>
                </div>
              </section>
              <div className="hint">
                <Keyboard />
                <span>{keyboard}</span>
              </div>
              <h2>사용법</h2>
              <Code lines={sources[key]} />
              <h2>API</h2>
              <p>물음표가 있는 속성은 선택 사항입니다.</p>
              <ApiTables rows={api[id]} />
              <footer>
                {index > 0 && (
                  <a href={"#" + catalog[index - 1][1]}>
                    <ArrowLeft />
                    {catalog[index - 1][0]}
                  </a>
                )}
                <div className="space" />
                {index < catalog.length - 1 && (
                  <a href={"#" + catalog[index + 1][1]}>
                    {catalog[index + 1][0]}
                    <ArrowRight />
                  </a>
                )}
              </footer>
            </>
          )}
        </main>
      </div>
    </div>
  )
}
