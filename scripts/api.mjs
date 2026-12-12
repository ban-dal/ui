import { readFileSync, readdirSync, writeFileSync } from "node:fs"

const read = (p) => readFileSync(p, "utf8")
const result = {}
for (const file of readdirSync("src/examples")) {
  const id = file.replace(".tsx", "")
  const local = "src/components/" + id + "/types.ts"
  if (["button", "group", "input", "email-input", "combobox", "rich-text-editor"].includes(id)) {
    result[id] = []
    for (const [, part, body] of read(local).matchAll(
      /export interface (\w+)Props(?: extends [^{]+)?\s*\{([^}]+)\}/g,
    )) {
      for (const [, prop, type] of body.matchAll(/^\s*([\w?"-]+):\s*(.+)$/gm))
        result[id].push([part, prop, type.trim().replace(/;$/, "")])
    }
  } else {
    const api = read("node_modules/@ui-sdk/react/docs/components/" + id + ".md")
      .split("## API Reference")
      .at(-1)
    let part = ""
    const rows = []
    for (const l of api.split(/\r?\n/)) {
      if (l.startsWith("### ")) part = l.slice(4).trim()
      if (["State", "Controller", "Events", "Reasons", "Keyboard"].includes(part)) break
      const m = l.match(/^- `([^`]+)` \(`(.+?)`\):/)
      if (m && part) rows.push([part, m[1], m[2]])
    }
    if (id === "date-picker")
      rows.unshift(
        ["DateField", "label", "string"],
        ["DateField", "...options", "Omit<DatePickerProps, 'mode' | 'children'>"],
      )
    result[id] = rows
  }
  if (!result[id].length) console.warn("No props", id)
}
writeFileSync("src/api.generated.json", JSON.stringify(result))
