import { chromium } from "playwright"
import { preview } from "vite"
import { readdirSync } from "node:fs"
import { createRequire } from "node:module"
const server = await preview({
  preview: { port: 4178, host: "127.0.0.1" },
  build: { outDir: "dist-docs" },
})
let browser
const failures = []
try {
  browser = await chromium.launch(process.env.CHROME ? { channel: "chrome" } : {})
  const page = await browser.newPage()
  page.setDefaultTimeout(4500)
  page.on("pageerror", (err) => failures.push(err.message))
  await page.goto(server.resolvedUrls.local[0])
  const pages = readdirSync("src/examples").map((x) => x.replace(".tsx", ""))
  for (const [width, mode] of [
    [1200, "light"],
    [375, "dark"],
  ]) {
    await page.setViewportSize({ width, height: 850 })
    await page.emulateMedia({ colorScheme: mode })
    await page.reload()
    await page.waitForSelector("main h1")
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)
    if (bg !== (mode === "dark" ? "rgb(28, 29, 33)" : "rgb(255, 255, 255)"))
      failures.push([mode, bg])
    await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") })
    for (const id of ["start", ...pages]) {
      await page.evaluate((id) => {
        location.hash = id
      }, id)
      try {
        await page.waitForFunction(
          (id) =>
            document.querySelector("main h1")?.textContent.toLowerCase() ===
            (id === "start" ? "graphite" : id.replaceAll("-", "")),
          id,
        )
        if (id !== "start") await page.waitForSelector(".demo > :not([aria-busy=true])")
        if (id === "rich-text-editor") await page.waitForSelector(".tiptap")
        if (id === "combobox" || id === "email-input") {
          const field = page.locator(".demo input[role=combobox]")
          await field.click()
          await field.fill(id === "combobox" ? "ㅅㅇ" : "kdh@n")
          await page.getByRole("option").first().waitFor()
          if (id === "combobox") {
            await page.locator('[data-slot="combobox-content"]').evaluate(async (popup) => {
              await Promise.allSettled(popup.getAnimations().map((a) => a.finished))
            })
          }
          const centered = await field.evaluate((el) => {
            const center = (node) => {
              const rect = node.getBoundingClientRect()
              return rect.y + rect.height / 2
            }
            const group = el.parentElement
            return [...group.children].every(
              (child) => !child.offsetWidth || Math.abs(center(child) - center(group)) <= 1,
            )
          })
          if (!centered) failures.push([mode, id, "vertical alignment"])
          if (id === "email-input") {
            await field.evaluate((el) => {
              window.emailFrame = new Promise((resolve) => {
                el.addEventListener(
                  "input",
                  () =>
                    requestAnimationFrame(() => {
                      const popup = document.querySelector('[data-slot="autocomplete-content"]')
                      const options = [...document.querySelectorAll('[role="option"]')]
                      resolve(
                        popup &&
                          getComputedStyle(popup).opacity === "1" &&
                          options.length === 5 &&
                          options.every(
                            (row) =>
                              getComputedStyle(row).opacity === "1" &&
                              row.getBoundingClientRect().bottom <=
                                popup.getBoundingClientRect().bottom,
                          ),
                      )
                    }),
                  { once: true },
                )
              })
            })
            await field.press("Backspace")
            if (!(await page.evaluate(() => window.emailFrame)))
              failures.push([mode, id, "suggestions hidden on first frame"])
            await field.press("ArrowDown")
            if (
              !(await field.evaluate((el) => {
                const active = document.getElementById(el.getAttribute("aria-activedescendant"))
                return active?.hasAttribute("data-highlighted") && !active.getAnimations().length
              }))
            )
              failures.push([mode, id, "delayed keyboard highlight"])
          }
          const box = await field.boundingBox()
          if (!box || box.width < 120) failures.push([mode, id, "input bounds", box])
          if (await field.evaluate((el) => getComputedStyle(el).outlineStyle !== "none"))
            failures.push([mode, id, "duplicate field outline"])
        }
        if (id === "select") {
          const trigger = page.getByRole("combobox", { name: "진행 시간" })
          await trigger.click()
          await page.keyboard.press("ArrowDown")
          const list = page.getByRole("listbox")
          await list.waitFor()
          await list.evaluate(async (el) => {
            await Promise.all(
              el.getAnimations({ subtree: true }).map((a) => a.finished.catch(() => {})),
            )
          })
          const anchor = await trigger.boundingBox()
          const popup = await list.boundingBox()
          if (
            !anchor ||
            !popup ||
            anchor.width < 150 ||
            Math.abs(anchor.width - popup.width) > 1 ||
            popup.x < 0 ||
            popup.x + popup.width > width ||
            popup.y < 0 ||
            popup.y + popup.height > 850
          )
            failures.push([mode, id, "popup bounds", anchor, popup])
        }
        const issues = await page.evaluate(async () => {
          await document.fonts.ready
          const report = await window.axe.run(document, {
            runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] },
          })
          const rows = report.violations.map((v) => [
            v.id,
            v.nodes.slice(0, 2).map((n) => n.target.join(" ")),
          ])
          if (document.documentElement.scrollWidth > innerWidth)
            rows.push(["overflow", document.documentElement.scrollWidth])
          return rows
        })
        if (issues.length) failures.push([mode, id, issues])
      } catch (e) {
        failures.push([mode, id, e.message.slice(0, 110)])
      }
    }
  }
  const touch = await browser.newPage({
    viewport: { width: 375, height: 750 },
    hasTouch: true,
    isMobile: true,
    colorScheme: "dark",
  })
  touch.setDefaultTimeout(4000)
  for (const id of ["popover", "menu", "dialog", "alert-dialog", "drawer"]) {
    await touch.goto(server.resolvedUrls.local[0] + "#" + id)
    const trigger = touch.locator('[data-slot="' + id + '-trigger"]').first()
    await trigger.tap()
    const panel = touch.locator('[data-slot="' + id + '-content"]')
    await panel.waitFor()
    const action = panel.locator(
      id === "menu" ? '[data-slot="menu-item"]' : '[data-slot="' + id + '-close"]',
    )
    await action.first().waitFor()
    for (const control of [trigger, ...(await action.all())]) {
      const [width, height] = await control.evaluate((el) => [el.offsetWidth, el.offsetHeight])
      if (width < 44 || height < 44) failures.push([id, "touch target", width, height])
    }
    await touch.keyboard.press("Escape")
    await panel.waitFor({ state: "hidden" })
    if (!(await trigger.evaluate((el) => el === document.activeElement)))
      failures.push([id, "focus restoration"])
    await trigger.tap()
    await action.first().tap()
    await panel.waitFor({ state: "hidden" })
  }
  console.log(pages.length + 1, "pages × 2 themes, 5 touch overlays")
  if (failures.length) {
    console.error(JSON.stringify(failures, null, 2))
    process.exitCode = 1
  }
} finally {
  await browser?.close()
  await server.close()
}
