import { Table } from "../index"
import { Fragment, useState } from "react"
import { ChevronRight, Link2, Search } from "lucide-react"
import { examplesFor } from "./content"
import { api, propId } from "./links"
const scenarioByProp: Record<string, string> = {
  placeholder: "basic",
  variant: "variants",
  size: "sizes",
  readOnly: "readonly",
  clearable: "search",
  orientation: "vertical",
  length: "six",
  activateOnFocus: "manual",
  multiple: "many",
  autoResize: "grow",
  defaultOpen: "open",
  defaultPressed: "active",
  min: "limit",
  max: "limit",
  mode: "range",
  name: "form",
  onValueChange: "json",
}
export function Api({ id, target }: { id: string; target: string }) {
  const [filter, setFilter] = useState("")
  const parts = new Map<string, string[][]>()
  const rows = api[id].rows
  const examples = examplesFor(id)
  for (const row of rows) {
    if (!row.join(" ").toLowerCase().includes(filter.trim().toLowerCase())) continue
    if (!parts.has(row[0])) parts.set(row[0], [])
    parts.get(row[0])!.push(row)
  }
  return (
    <div className="reference">
      <label className="find">
        <Search />
        <input
          type="search"
          aria-label="API 속성 검색"
          placeholder="이름, 타입, 설명 검색"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </label>
      {!parts.size && <p role="status">일치하는 속성이 없습니다.</p>}
      {Array.from(parts, ([part, props]) => (
        <section key={part}>
          {part !== rows[0][0] || rows.some((r) => r[0] !== part) ? <h3>{part}</h3> : null}
          <Table className="props" aria-label={part + " 속성"}>
            <thead>
              <tr>
                <th scope="col">속성</th>
                <th scope="col">타입</th>
                <th scope="col">기본값</th>
              </tr>
            </thead>
            <tbody>
              {props.map(([, name, type, description, initial]) => {
                const key = propId(part, name)
                const property = name.replace("?", "")
                const scenario = examples.find(
                  (example) => example.key === property || example.key === scenarioByProp[property],
                )
                return (
                  <Fragment key={key}>
                    <tr className="propRow">
                      <th scope="row">
                        <details id={key} open={target === key}>
                          <summary aria-controls={key + "-description"}>
                            <ChevronRight aria-hidden />
                            <code>{property}</code>
                            {!name.endsWith("?") && <small>필수</small>}
                          </summary>
                        </details>
                      </th>
                      <td>
                        <code>{type}</code>
                      </td>
                      <td>
                        <code>{initial || "—"}</code>
                      </td>
                    </tr>
                    <tr id={key + "-description"}>
                      <td colSpan={3}>
                        <div className="explain">
                          <div>
                            <p
                              lang={
                                /^[A-Za-z]/.test(description) && !/[가-힣]/.test(description)
                                  ? "en"
                                  : "ko"
                              }
                            >
                              {description}
                            </p>
                            {scenario && (
                              <a
                                className="exampleLink"
                                href={"#" + id + "/example-" + scenario.key}
                              >
                                예제 보기 · {scenario.label}
                              </a>
                            )}
                          </div>
                          <a
                            href={"#" + id + "/" + key}
                            aria-label={part + " " + name + " 바로가기"}
                          >
                            <Link2 />
                            링크
                          </a>
                        </div>
                      </td>
                    </tr>
                  </Fragment>
                )
              })}
            </tbody>
          </Table>
        </section>
      ))}
    </div>
  )
}
