import assert from "node:assert/strict"
import { readFileSync, readdirSync } from "node:fs"

const [archive] = JSON.parse(readFileSync(0, "utf8"))
const files = new Set(archive.files.map(({ path }) => path))
const index = "dist/docs/README.md"
assert(files.has(index), `Missing ${index} in npm package`)
const guide = readFileSync(index, "utf8")
const examples = readdirSync("src/examples").filter((file) => file.endsWith(".tsx"))
for (const file of examples) {
  const path = "components/" + file.replace(/\.tsx$/, ".md")
  assert(guide.includes(`](./${path})`), `Missing link to ${path}`)
  assert(files.has("dist/docs/" + path), `Missing ${path} in npm package`)
  const page = readFileSync("dist/docs/" + path, "utf8")
  assert(!page.includes("../index"), `Internal import in ${path}`)
}
console.log(`Verified npm package guide and ${examples.length} component documents`)

for (const path of files) {
  if (!path.startsWith("dist/docs/") || !path.endsWith(".md")) continue
  const page = readFileSync(path, "utf8")
  for (const [, href] of page.matchAll(/\]\((\.\.?\/[^)]+\.md)\)/g)) {
    const resolved = new URL(href, "https://local/" + path).pathname.slice(1)
    assert(files.has(resolved), "Missing packaged document " + resolved + " linked from " + path)
  }
  assert(!page.includes('../index"'), "Internal import in " + path)
}
