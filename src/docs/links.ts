import { byId, examplePath } from "./content"
import { pages } from "./guides"
import data from "../api.generated.json"

export const api: Record<string, { rows: string[][]; tree: string }> = data
export function propId(part: string, name: string) {
  return "prop-" + part.replaceAll(" ", "-") + "-" + name.replace("?", "")
}
export const repo = "https://github.com/ban-dal/ui"
export const nameOf = (id: string) => byId[id]?.title ?? pages[id]?.title ?? "전체 보기"
export const pathFor = (path: string) => "/" + examplePath(path)
