import { useRef, useState, useEffect } from "react"
import {
  Layers,
  Search,
  Menu,
  Moon,
  Sun,
  X,
  ArrowUpRight,
  BookOpen,
  Blocks,
  LayoutGrid,
  PanelsTopLeft,
  FileText,
} from "lucide-react"
import { catalog } from "../catalog"
import { version } from "../../package.json"
import { categories, byId, content, examplesFor } from "./content"
import { pages, patterns } from "./guides"
import { api, propId, nameOf, repo } from "./links"
const groups: Record<string, string[]> = {
  시작하기: ["start", "theme", "ai"],
  가이드: ["choice", "forms", "state", "accessibility", "motion"],
  컴포넌트: ["components"],
  ...categories,
  패턴: Object.keys(patterns),
  리소스: ["changes"],
}
const documents = [
  ...Object.entries(pages).map(([id, p]) => [
    id,
    id === "start" ? "시작하기" : p.title,
    p.summary + " " + p.sections.flat().join(" "),
  ]),
  ["components", "컴포넌트 전체 보기", ""],
  ...catalog.map(([title, id, d, k]) => [id, title, d + " " + k + " " + content[id][0]]),
]
const records = [
  ...documents,
  ...catalog.flatMap(([title, id]) =>
    examplesFor(id).map((x) => [id + "/example-" + x.key, title + " / " + x.label, x.key]),
  ),
  ...catalog.flatMap(([title, id]) =>
    api[id].rows.map(([part, name, type]) => [
      id + "/" + propId(part, name),
      part + " / " + name,
      title + " " + type,
    ]),
  ),
]
function Side({ id, close }: { id: string; close?: () => void }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const current = ref.current?.querySelector<HTMLElement>("[aria-current]")
    if (current && ref.current) {
      const nav = ref.current
      const y = current.getBoundingClientRect().top - nav.getBoundingClientRect().top
      if (y < 0 || y + 42 > nav.clientHeight) nav.scrollTop += y - nav.clientHeight / 2
    }
  }, [id])
  return (
    <nav className="side" ref={ref} aria-label="문서 탐색">
      {Object.entries(groups).map(([title, items]) => (
        <div key={title}>
          <strong>{title}</strong>
          {items.map((i) => (
            <a key={i} href={"#" + i} aria-current={id === i ? "page" : undefined} onClick={close}>
              {i === "components" && <LayoutGrid />}
              {i === "start" ? "소개 및 설치" : nameOf(i)}
            </a>
          ))}
        </div>
      ))}
    </nav>
  )
}
export function Navigation({
  id,
  night,
  toggle,
}: {
  id: string
  night: boolean
  toggle: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const menu = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState("")
  const term = query.toLowerCase().trim()
  const matches = !term
    ? documents
    : records
        .filter(([path, title, text]) =>
          term
            .split(/\s+/)
            .every((word) => (path + " " + title + " " + text).toLowerCase().includes(word)),
        )
        .sort(
          (a, b) =>
            Number(b[1].toLowerCase().includes(term)) - Number(a[1].toLowerCase().includes(term)),
        )
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (!e.defaultPrevented && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        menu.current?.close()
        dialog.current?.showModal()
      }
    }
    window.addEventListener("keydown", key)
    return () => window.removeEventListener("keydown", key)
  }, [])
  const active =
    Object.hasOwn(byId, id) || id === "components"
      ? "components"
      : Object.hasOwn(patterns, id)
        ? "patterns"
        : "docs"
  return (
    <>
      <a
        className="skip"
        href="#content"
        onClick={(e) => {
          e.preventDefault()
          document.querySelector("main")?.focus()
        }}
      >
        본문으로 이동
      </a>
      <header className="top">
        <div>
          <button
            className="mobile"
            aria-label="문서 메뉴"
            onClick={() => menu.current?.showModal()}
          >
            <Menu />
          </button>
          <a className="brand" href="#start">
            <Layers />
            Graphite
          </a>
          <span className="version">v{version}</span>
          <nav aria-label="주요 메뉴">
            <a href="#start" data-on={active === "docs"}>
              문서
            </a>
            <a href="#components" data-on={active === "components"}>
              컴포넌트
            </a>
            <a href="#login" data-on={active === "patterns"}>
              패턴
            </a>
          </nav>
          <span className="space" />
          <button
            className="search"
            aria-label="문서 검색"
            onClick={() => dialog.current?.showModal()}
          >
            <Search />
            <span>문서 검색</span>
            <kbd>Ctrl K</kbd>
          </button>
          <a className="git" href={repo}>
            GitHub
            <ArrowUpRight />
          </a>
          <button aria-label={night ? "라이트 모드" : "다크 모드"} onClick={toggle}>
            {night ? <Sun /> : <Moon />}
          </button>
        </div>
      </header>
      <dialog
        ref={menu}
        aria-label="문서 메뉴"
        className="drawer"
        onClick={(e) => {
          if (e.target === menu.current) menu.current.close()
        }}
      >
        <div>
          <button aria-label="메뉴 닫기" onClick={() => menu.current?.close()}>
            <X />
          </button>
          <Side id={id} close={() => menu.current?.close()} />
        </div>
      </dialog>
      <dialog
        ref={dialog}
        aria-label="문서 검색"
        onClose={() => setQuery("")}
        className="palette"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault()
            const options = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("input,a"))
            const i = options.indexOf(document.activeElement as HTMLElement)
            options[
              (i + (e.key === "ArrowDown" ? 1 : -1) + options.length) % options.length
            ]?.focus()
          }
        }}
      >
        <div className="find">
          <Search />
          <input
            type="search"
            aria-label="검색어"
            placeholder="컴포넌트, 예제, 속성 검색"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.nativeEvent.isComposing)
                dialog.current?.querySelector("a")?.click()
            }}
          />
          <button aria-label="검색 닫기" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <div className="results">
          {!matches.length && <p role="status">검색 결과가 없습니다.</p>}
          {matches.map(([path, title]) => (
            <a key={path} href={"#" + path} onClick={() => dialog.current?.close()}>
              {path.includes("/") ? (
                <FileText />
              ) : byId[path] ? (
                <Blocks />
              ) : patterns[path] ? (
                <PanelsTopLeft />
              ) : (
                <BookOpen />
              )}
              {title}
            </a>
          ))}
        </div>
      </dialog>
      <aside className="rail">
        <Side id={id} />
      </aside>
    </>
  )
}
