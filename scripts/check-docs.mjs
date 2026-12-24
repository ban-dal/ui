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
        if (id === "checkbox" || id === "radio") {
          const labels = page.locator(".demo label")
          const indicator = page.locator(`.demo [data-slot="${id}-indicator"][data-checked]`)
          for (const reducedMotion of ["no-preference", "reduce"]) {
            await page.emulateMedia({ reducedMotion })
            await labels.first().click()
            await indicator.waitFor({ state: "attached" })
            const property = id === "checkbox" ? "clip-path" : "scale"
            const motion = await indicator.evaluate((el) => {
              const style = getComputedStyle(el)
              return [style.transitionProperty, style.transitionDuration]
            })
            if (
              reducedMotion === "reduce"
                ? motion[1] !== "0s"
                : !motion[0].split(", ").includes(property) || motion[1] === "0s"
            )
              failures.push([mode, id, reducedMotion, motion])
            await labels.nth(id === "radio" ? 1 : 0).click()
            await page
              .locator(`.demo [data-slot="${id}-indicator"][data-ending-style]`)
              .first()
              .waitFor({ state: "detached" })
            if ((await indicator.count()) !== (id === "radio" ? 1 : 0))
              failures.push([mode, id, "selection after reversal"])
          }
          await page.emulateMedia({ reducedMotion: "no-preference" })
        }
        if (id === "tooltip") {
          const triggers = page.locator('.demo [data-slot="tooltip-trigger"]')
          const tips = page.locator('[data-slot="tooltip-content"]:visible')
          await triggers.first().hover()
          await tips.first().waitFor()
          for (const index of [1, 2, 3, 4, 3, 2, 1, 0]) {
            const trigger = triggers.nth(index)
            await trigger.hover()
            const label = await trigger.getAttribute("aria-label")
            const shown = await tips.evaluateAll((nodes) =>
              nodes
                .filter((node) => getComputedStyle(node).opacity !== "0")
                .map((node) => [node.textContent, node.hasAttribute("data-instant")]),
            )
            if (shown.length !== 1 || shown[0][0] !== label || !shown[0][1])
              failures.push([mode, id, "hover handoff", label, shown])
          }
          await page.keyboard.press("Escape")
          await tips.first().waitFor({ state: "hidden" })
          await page.mouse.move(0, 0)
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
        if (id !== "start") {
          const geometry = await page.locator(".demo").evaluate((demo) => {
            const errors = []
            const bounds = demo.parentElement.getBoundingClientRect()
            for (const node of demo.querySelectorAll("[data-slot]")) {
              const rect = node.getBoundingClientRect()
              if (rect.width <= 1 || rect.height <= 1 || node.closest("[hidden]")) continue
              // 다음 슬라이드는 가려진 채 옆에서 기다린다.
              if (node.closest('[data-slot="carousel-content"]')) continue
              if (rect.left < bounds.left - 1 || rect.right > bounds.right + 1)
                errors.push([node.dataset.slot, "outside preview"])
            }
            const field = demo.querySelector(
              '[data-slot="date-input"], [data-slot="time-input"], [data-slot="password-input"], [data-slot="otp-input-slot"]',
            )
            if (field && field.offsetHeight < 44) errors.push(["field height", field.offsetHeight])

            for (const group of demo.querySelectorAll('[data-slot="group"]')) {
              const parts = [...group.children].filter((el) =>
                el.matches('[data-slot="input-group"], [data-slot="select-trigger"]'),
              )
              if (group.scrollWidth > group.clientWidth + 1) errors.push(["group overflow"])
              if (parts.length !== 2) continue
              const [left, right] = parts.map((el) => el.getBoundingClientRect())
              if (
                Math.abs(left.right - right.left) > 0.5 ||
                left.height !== right.height ||
                parts.some(
                  (el) =>
                    getComputedStyle(el).borderLeftWidth !== "0px" ||
                    getComputedStyle(el).boxShadow !== "none",
                )
              )
                errors.push(["group seam"])
            }
            return errors
          })
          if (geometry.length) failures.push([mode, id, geometry])
        }
        const issues = await page.evaluate(async () => {
          await document.fonts.ready
          // 패널이 나타나는 동안에는 투명도가 변하므로 전환이 끝난 뒤 글자 대비를 측정합니다.
          const panel = document.querySelector('.demo [data-slot="tabs-panel"]:not([hidden])')
          if (panel)
            await Promise.allSettled(panel.getAnimations().map((motion) => motion.finished))
          // 팝업이 열린 동안 Base UI가 두는 포커스 경계와, 잠시 가려 두는 바깥 영역은 제외한다.
          const owned = document.querySelector('[role="combobox"][aria-expanded="true"]')
            ? "[data-base-ui-focus-guard], [aria-hidden=true]:not(.demo *, [role=listbox] *)"
            : "[data-base-ui-focus-guard]"
          const report = await window.axe.run(document, {
            runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] },
          })
          const rows = report.violations
            .map(({ id, nodes }) => [
              id,
              nodes
                .map((node) => node.target.join(" "))
                .filter(
                  (target) =>
                    id !== "aria-hidden-focus" || !document.querySelector(target)?.matches(owned),
                )
                .slice(0, 2),
            ])
            .filter(([, targets]) => targets.length)
          for (const code of document.querySelectorAll(".snippet pre")) {
            const button = code.parentElement.querySelector("button").getBoundingClientRect()
            const box = code.getBoundingClientRect()
            if (
              box.right > button.left &&
              box.top + parseFloat(getComputedStyle(code).paddingTop) < button.bottom
            )
              rows.push(["copy button covers code"])
          }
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
  await page.keyboard.press("Control+k")
  await page.getByRole("searchbox", { name: "검색어" }).fill("loadingText")
  await page.keyboard.press("Enter")
  await page.waitForSelector("#prop-Button-loadingText[open] summary:focus")
  if (
    (await page.locator("main").count()) !== 1 ||
    (await page.locator("details[open]").count()) !== 1
  )
    failures.push("Search did not replace the previous document")
  await page.goto(server.resolvedUrls.local[0] + "#select/example-form")
  const submit = page.locator(".demo").getByRole("button", { name: "확인" })
  await submit.click()
  await page.locator(".demo output").getByText("dev").waitFor()
  await page.getByRole("button", { name: "코드", exact: true }).click()
  await page.locator(".preview pre").filter({ hasText: "new FormData" }).waitFor()
  await page.getByRole("button", { name: "예제 초기화" }).click()
  await submit.waitFor()
  if (await page.locator(".demo output").textContent())
    failures.push("Example reset did not clear the submitted value")
  await page.goto(server.resolvedUrls.local[0] + "#button")
  await page.locator(".controls").getByLabel("disabled").check()
  if (!(await page.locator(".demo button").first().isDisabled()))
    failures.push("Preview ignored disabled")
  await page.getByRole("button", { name: "코드", exact: true }).click()
  await page.locator(".preview pre").filter({ hasText: "disabled={true}" }).waitFor()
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
  await touch.setViewportSize({ width: 320, height: 640 })
  for (const id of ["calendar", "date-picker", "toast", "rich-text-editor", "button", "switch"]) {
    await touch.goto(server.resolvedUrls.local[0] + "#" + id)
    const demo = touch.locator(".demo")
    await demo.locator("> :not([aria-busy=true])").first().waitFor()
    if (id === "calendar" || id === "date-picker") {
      if (id === "date-picker") await demo.locator('[data-slot="date-picker-trigger"]').tap()
      const heading = touch.locator('[data-slot="calendar-heading"]')
      await heading.waitFor()
      const month = await heading.innerText()
      await touch.locator('[data-slot="calendar-next"]').tap()
      if ((await heading.innerText()) === month) failures.push([id, "month did not change"])
      const dayLabels = await touch.locator('[data-slot="calendar-day"]').allTextContents()
      if (dayLabels.length < 28 || dayLabels.some((day) => /일$/.test(day)))
        failures.push([id, "calendar day format"])
      const grid = await touch.locator('[data-slot="calendar-grid"]').boundingBox()
      const title = await heading.boundingBox()
      if (
        grid.x < 0 ||
        grid.x + grid.width > 320 ||
        Math.abs(grid.x + grid.width / 2 - title.x - title.width / 2) > 1
      )
        failures.push([id, "calendar alignment", grid, title])
    }
    if (id === "toast") {
      await demo.locator("button").tap()
      const toast = touch.locator('[data-slot="toast"]')
      const close = toast.locator('[data-slot="toast-close"]')
      await close.waitFor()
      if (
        !(await close.evaluate(
          (el) => el.parentElement.clientWidth - el.offsetLeft - el.offsetWidth <= 20,
        ))
      )
        failures.push([id, "close alignment"])
      await close.tap()
      await toast.waitFor({ state: "hidden" })
    }
    if (id === "rich-text-editor") {
      await demo.locator(".tiptap").fill("A".repeat(150))
      if (
        await demo.evaluate(
          (el) =>
            el.scrollWidth > el.clientWidth ||
            [...el.querySelectorAll("button")].some((button) => button.offsetWidth < 44),
        )
      )
        failures.push([id, "toolbar or editor overflow"])
    }
    if (id === "button") {
      const save = demo.locator("button").first()
      const width = await save.evaluate((el) => el.offsetWidth)
      await save.tap()
      if (
        !(await save.evaluate(
          (el, before) =>
            el.hasAttribute("data-pending") &&
            el.offsetWidth === before &&
            getComputedStyle(el).transitionDelay === "0s",
          width,
        ))
      )
        failures.push([id, "loading changed width or delayed press"])
    }
    if (id === "switch") {
      const label = demo.locator("label")
      for (const state of ["false", "true"]) {
        await label.tap()
        if ((await demo.getByRole("switch").getAttribute("aria-checked")) !== state)
          failures.push([id, "tap", state])
      }
    }
  }
  console.log(pages.length + 1, "pages × 2 themes, 5 touch overlays, 6 narrow touch demos")
  if (failures.length) {
    console.error(JSON.stringify(failures, null, 2))
    process.exitCode = 1
  }
} finally {
  await browser?.close()
  await server.close()
}
