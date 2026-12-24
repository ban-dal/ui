import { categoryNames, components } from "./components.ts"

export const byId = Object.fromEntries(components.map((doc) => [doc.id, doc]))
export const categories = Object.fromEntries(
  categoryNames.map((name) => [
    name,
    components.filter(({ category }) => category === name).map(({ id }) => id),
  ]),
)
export const examplesFor = (id: string) =>
  Object.entries(byId[id].examples).map(([key, label]) => ({
    key,
    label,
    path: key === "group" ? "group" : "docs/examples/" + id + "-" + key,
  }))

export const examplePath = (path: string) =>
  "src/" + (path.startsWith("docs/examples/") ? path : "examples/" + path) + ".tsx"
