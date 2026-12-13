import { tableSizes, tableVariants } from "../components/table/types"
import { inputSizes } from "../components/input/types"
import { buttonSizes, buttonVariants } from "../components/button/types"
import { pathFor } from "./links"
import { Fragment, lazy, Suspense, useState, useRef, type ComponentType } from "react"
import { Check, Copy, RotateCcw, Sun, Moon, Monitor, Smartphone, CodeXml, Eye } from "lucide-react"
type Options = Record<string, string | boolean>
const sizes = (values: readonly string[]) => ["md", ...values.filter((s) => s !== "md")]
const controls: Record<string, Record<string, string[] | boolean>> = {
  table: { variant: [...tableVariants], size: [...tableSizes], striped: false },
  "data-table": { variant: [...tableVariants], size: [...tableSizes], striped: false },
  button: { variant: [...buttonVariants], size: sizes(buttonSizes), disabled: false },
  select: { disabled: false, required: false },
  input: { size: sizes(inputSizes), clearable: false, readOnly: false },
  "date-picker": { locale: ["ko-KR", "en-US", "ja-JP"], disabled: false, readOnly: false },
}
const demos = Object.fromEntries(
  Object.entries(
    import.meta.glob<{ default: ComponentType }>([
      "/src/examples/*.tsx",
      "/src/docs/examples/*.tsx",
    ]),
  ).map(([key, load]) => [key, lazy(load)]),
)
type Snippet = [text: string, light: string, dark: string][][]
const sources = import.meta.glob<Snippet>(
  ["/src/examples/*.tsx", "/src/docs/examples/*.tsx", "/docs/snippets/*"],
  {
    query: "?snippet",
    import: "default",
  },
)
const snippets = Object.fromEntries(
  Object.entries(sources).map(([path, load]) => [
    path,
    lazy(async () => {
      const lines = await load()
      return {
        default: ({ options }: { options?: Options }) => (
          <Highlighted lines={lines} path={path} options={options} />
        ),
      }
    }),
  ]),
)
export function Code({ path, options }: { path: string; options?: Options }) {
  const Snippet = snippets[!path.includes("/") ? "/docs/snippets/" + path : path]
  return (
    <Suspense fallback={<div aria-busy="true">코드 불러오는 중…</div>}>
      <Snippet options={options} />
    </Suspense>
  )
}
function Highlighted({
  path,
  lines,
  options,
}: {
  path: string
  lines: Snippet
  options?: Options
}) {
  const [done, setDone] = useState(false)
  const ref = useRef<HTMLPreElement>(null)
  return (
    <div className="snippet">
      <span className="language">{path.split("/").at(-1)}</span>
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
          {options && Object.keys(options).length > 0 && (
            <span className="usageLine">
              {"export function Configured() {\n  return <Example " +
                Object.entries(options)
                  .map(
                    ([k, v]) =>
                      k + "=" + (typeof v === "boolean" ? "{" + v + "}" : JSON.stringify(v)),
                  )
                  .join(" ") +
                " />\n}\n\n"}
            </span>
          )}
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

export function Preview({ path, night, title }: { path: string; night: boolean; title: string }) {
  const [options, configure] = useState<Options>({})
  const settings = controls[path]
  const [code, setCode] = useState(false)
  const [inverse, setInverse] = useState(false)
  const [small, setSmall] = useState(false)
  const [revision, reset] = useState(0)
  const key = pathFor(path)
  const Example = demos[key]
  const dark = inverse ? !night : night
  return (
    <section className="preview" aria-label={title + " 예제"}>
      <div className="tools">
        <button aria-pressed={!code} onClick={() => setCode(false)}>
          <Eye />
          미리보기
        </button>
        <button aria-pressed={code} onClick={() => setCode(true)}>
          <CodeXml />
          코드
        </button>
        <span className="space" />
        <button
          className="widthToggle"
          disabled={code}
          aria-label="모바일 너비"
          aria-pressed={small}
          onClick={() => setSmall(!small)}
        >
          {small ? <Monitor /> : <Smartphone />}
        </button>
        <button
          disabled={code}
          aria-label="예제 테마 전환"
          aria-pressed={inverse}
          onClick={() => setInverse(!inverse)}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
        <button
          aria-label="예제 초기화"
          onClick={() => {
            reset(revision + 1)
            configure({})
            setInverse(false)
            setSmall(false)
            setCode(false)
          }}
        >
          <RotateCcw />
        </button>
      </div>
      <div hidden={code}>
        <div className="canvas" style={{ colorScheme: dark ? "dark" : "light" }} data-small={small}>
          <div className="demo" key={revision}>
            <Suspense fallback={<span aria-busy="true">불러오는 중…</span>}>
              <Example {...options} />
            </Suspense>
          </div>
        </div>
      </div>
      {code && <Code path={key} options={options} />}
      {settings && (
        <div className="controls">
          {Object.entries(settings).map(([name, values]) => (
            <label key={name}>
              {Array.isArray(values) ? (
                <>
                  {name}
                  <select
                    value={String(options[name] ?? values[0])}
                    onChange={(e) => configure({ ...options, [name]: e.target.value })}
                  >
                    {values.map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </>
              ) : (
                <>
                  <input
                    type="checkbox"
                    checked={Boolean(options[name])}
                    onChange={(e) => configure({ ...options, [name]: e.target.checked })}
                  />
                  {name}
                </>
              )}
            </label>
          ))}
        </div>
      )}
    </section>
  )
}
