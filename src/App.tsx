import { useState, useEffect, useLayoutEffect } from "react"
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  CodeXml,
  Link2,
  Keyboard,
  ArrowUpRight,
  Check,
  Copy,
} from "lucide-react"
import { catalog } from "./catalog"
import { byId, categories, categoryOf, content, examplesFor } from "./docs/content"
import { pages, patterns } from "./docs/guides"
import { Api } from "./docs/Api"
import { Preview, Code } from "./docs/Preview"
import { nameOf, repo, pathFor, api } from "./docs/links"
import { Navigation } from "./docs/Navigation"
import "./App.css"

function Related({ ids }: { ids: string[] }) {
  return (
    <div className="cards">
      {ids.map((id) => (
        <a href={"#" + id} key={id}>
          <strong>
            {nameOf(id)}
            <ArrowUpRight />
          </strong>
          <span>{byId[id]?.[2] ?? pages[id]?.summary ?? "모든 컴포넌트를 한눈에 살펴봅니다."}</span>
        </a>
      ))}
    </div>
  )
}
type Sections = [string, string][]
function Outline({ id, sections }: { id: string; sections: Sections }) {
  const [current, setCurrent] = useState("")
  useEffect(() => {
    const update = () => {
      const active = sections
        .filter(
          ([key]) => (document.getElementById(key)?.getBoundingClientRect().top ?? Infinity) < 145,
        )
        .at(-1)
      setCurrent(active?.[0] ?? sections[0]?.[0])
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [sections])
  return (
    <nav className="toc" aria-label="이 페이지에서">
      <strong>이 페이지에서</strong>
      {sections.map(([key, name]) => (
        <a
          href={"#" + id + "/" + key}
          key={key}
          aria-current={key === current ? "location" : undefined}
        >
          {name}
        </a>
      ))}
      <a href={"#" + id} className="back">
        맨 위로 ↑
      </a>
    </nav>
  )
}
function Heading({ id, section }: { id: string; section: [string, string] }) {
  return (
    <h2 id={section[0]} tabIndex={-1}>
      <a href={"#" + id + "/" + section[0]}>
        {section[1]}
        <Link2 />
      </a>
    </h2>
  )
}
function goToSection(target: string) {
  const key = target.startsWith("example-") ? "preview" : target
  const el = key && document.getElementById(key)
  if (el) {
    el.scrollIntoView()
    const focusTarget = el.querySelector("summary") ?? el
    focusTarget.focus({ preventScroll: true })
  } else {
    window.scrollTo(0, 0)
    document.querySelector("main")?.focus({ preventScroll: true })
  }
}
function PageActions({ path }: { path?: string }) {
  const [status, setStatus] = useState("")
  return (
    <div className="actions">
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(location.href)
            setStatus("복사 완료")
          } catch {
            setStatus("주소창에서 복사하세요")
          }
          setTimeout(() => setStatus(""), 2000)
        }}
      >
        {status ? <Check /> : <Copy />}
        {status || "링크 복사"}
      </button>
      {path && (
        <a href={repo + "/blob/main" + pathFor(path)}>
          <CodeXml />
          예제 소스
        </a>
      )}
    </div>
  )
}
export default function App() {
  const [hash, setHash] = useState(location.hash)
  const [night, setNight] = useState(
    () =>
      (localStorage.getItem("graphite.theme") ??
        (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light")) === "dark",
  )
  const [route, target = ""] = hash.slice(1).split("/")
  const id = route || "start"
  const row = Object.hasOwn(byId, id) ? byId[id] : undefined
  const guide = Object.hasOwn(pages, id) ? pages[id] : undefined
  const overview = id === "components"
  const title = row?.[0] ?? guide?.title ?? (overview ? "컴포넌트" : "문서를 찾을 수 없습니다")
  const [usage, refs, keys] = row ? content[id] : ["", "", ""]
  const examples = row ? examplesFor(id) : []
  const selected = examples.find((x) => target === "example-" + x.key)
  const sections: Sections = []
  if (row) {
    sections.push(["preview", "미리보기"], ["usage", "기본 사용법"])
    if (api[id].tree) sections.push(["anatomy", "구성 요소"])
    sections.push(
      ["examples", "예제"],
      ["access", "접근성"],
      ["api", "API"],
      ["related", "관련 컴포넌트"],
    )
  } else if (overview)
    Object.keys(categories).forEach((name, i) => sections.push(["group-" + i, name]))
  else if (guide) {
    guide.sections.forEach(([name], i) => sections.push(["guide-" + i, name]))
    if (guide.example) sections.push(["preview", "실행 예제"])
    sections.push(["related", "관련 문서"])
  }
  const heading = (key: string) => <Heading id={id} section={sections.find(([s]) => s === key)!} />
  useEffect(() => {
    const navigate = () => setHash(location.hash)
    window.addEventListener("hashchange", navigate)
    return () => window.removeEventListener("hashchange", navigate)
  }, [])
  useLayoutEffect(() => {
    document.documentElement.style.colorScheme = night ? "dark" : "light"
  }, [night])
  const pageTitle = id === "start" ? "시작하기" : title
  useLayoutEffect(() => {
    document.querySelector("title")?.replaceChildren(pageTitle + " · Graphite")
    goToSection(target)
  }, [hash, pageTitle, target])
  const index = catalog.findIndex((x) => x[1] === id)
  return (
    <div
      className="docs"
      onClick={(event) => {
        if (
          event.target instanceof Element &&
          event.target.closest("a")?.getAttribute("href") === hash &&
          hash
        )
          goToSection(target)
      }}
      data-layout={
        import.meta.env.DEV ? new URLSearchParams(location.search).get("layout") : undefined
      }
    >
      <Navigation
        id={id}
        night={night}
        toggle={() => {
          localStorage.setItem("graphite.theme", night ? "light" : "dark")
          setNight(!night)
        }}
      />
      <main key={id} tabIndex={-1} id="content">
        <div className="crumb">
          <a href={row ? "#components" : "#start"}>{row ? "컴포넌트" : "문서"}</a>
          <ChevronRight />
          {categoryOf(id) ??
            (Object.hasOwn(patterns, id) ? "패턴" : overview ? "전체 보기" : "가이드")}
        </div>
        <div className="title">
          <h1>{title}</h1>
          <PageActions path={row ? (selected?.path ?? id) : guide?.example} />
        </div>
        <p className="lead">
          {row?.[2] ??
            guide?.summary ??
            (overview
              ? catalog.length + "개 컴포넌트의 사용법과 예제를 살펴보세요."
              : "주소를 확인하거나 검색을 이용하세요.")}
        </p>
        <details className="jump">
          <summary>이 페이지에서</summary>
          <nav aria-label="페이지 목차">
            {sections.map(([key, name]) => (
              <a
                key={key}
                href={"#" + id + "/" + key}
                onClick={(e) => {
                  e.currentTarget.closest("details")!.open = false
                }}
              >
                {name}
              </a>
            ))}
          </nav>
        </details>
        {row ? (
          <>
            <div id="preview" tabIndex={-1}>
              <Preview
                key={selected?.path ?? id}
                path={selected?.path ?? id}
                title={title}
                night={night}
              />
              <nav aria-label="예제 선택" className="choices">
                {[{ label: id === "select" ? "제어 방식" : "기본", key: "" }, ...examples].map(
                  (x) => (
                    <a
                      key={x.key}
                      href={"#" + id + "/" + (x.key ? "example-" + x.key : "preview")}
                      aria-current={(selected?.key ?? "") === x.key ? "true" : undefined}
                    >
                      {x.label}
                    </a>
                  ),
                )}
              </nav>
            </div>
            {heading("usage")}
            <p>{usage}</p>
            <Code
              path={
                id === "button"
                  ? "save.tsx"
                  : pathFor(id === "select" ? "docs/examples/select-basic" : id)
              }
            />
            {api[id].tree && (
              <>
                {heading("anatomy")}
                <pre className="tree" tabIndex={0}>
                  {api[id].tree}
                </pre>
              </>
            )}
            {heading("examples")}
            <div className="scenario">
              {examples.map((x) => (
                <a key={x.key} href={"#" + id + "/example-" + x.key}>
                  {x.label}
                  <ArrowUpRight />
                </a>
              ))}
            </div>
            {heading("access")}
            <p className="hint">
              <Keyboard />
              {row[3]}
            </p>
            {keys && (
              <dl className="keys">
                {keys.split(";").map((k) => {
                  const [key, action] = k.split("|")
                  return (
                    <div key={key}>
                      <dt>
                        <kbd>{key}</kbd>
                      </dt>
                      <dd>{action}</dd>
                    </div>
                  )
                })}
              </dl>
            )}
            {heading("api")}
            <p>속성을 펼쳐 설명을 확인하세요. 기본값이 명시되지 않은 경우 —로 표시합니다.</p>
            <Api key={target.startsWith("prop-") ? target : id} id={id} target={target} />
            {heading("related")}
            <Related ids={refs.split(" ")} />
            <footer>
              {index > 0 && (
                <a href={"#" + catalog[index - 1][1]}>
                  <ArrowLeft />
                  {catalog[index - 1][0]}
                </a>
              )}
              <span className="space" />
              {index < catalog.length - 1 && (
                <a href={"#" + catalog[index + 1][1]}>
                  {catalog[index + 1][0]}
                  <ArrowRight />
                </a>
              )}
            </footer>
          </>
        ) : overview ? (
          Object.values(categories).map((items, i) => (
            <section key={i}>
              {heading("group-" + i)}
              <Related ids={items} />
            </section>
          ))
        ) : guide ? (
          <>
            {id === "start" && (
              <a className="mainlink" href="#components">
                컴포넌트 둘러보기 <ArrowRight />
              </a>
            )}
            {guide.sections.map(([, body, file], i) => (
              <section key={i}>
                {heading("guide-" + i)}
                <p>{body}</p>
                {file && <Code path={file} />}
              </section>
            ))}
            {guide.example && (
              <>
                {heading("preview")}
                <Preview title={title} path={guide.example} night={night} />
              </>
            )}
            {heading("related")}
            <Related ids={guide.links} />
          </>
        ) : (
          <a href="#start">시작하기</a>
        )}
      </main>
      <Outline id={id} sections={sections} />
    </div>
  )
}
