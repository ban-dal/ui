import { describe, expect, test, vi } from "vitest"
import { cdp, userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import { Combobox, type ComboboxOption } from "."

const options: ComboboxOption[] = [
  { value: "seoul", label: "서울특별시" },
  { value: "busan", label: "부산광역시" },
  { value: "daegu", label: "대구광역시" },
  { value: "gangwon", label: "강원특별자치도" },
  { value: "next", label: "Next.js" },
  { value: "closed", label: "폐쇄된 지역", disabled: true },
]

const optionNames = (screen: Awaited<ReturnType<typeof render>>) =>
  screen
    .getByRole("option")
    .elements()
    .map((option) => option.textContent)

describe("Combobox", () => {
  test("typing Hangul initial consonants filters the options", async () => {
    const screen = await render(<Combobox options={options} aria-label="지역" />)
    await screen.getByRole("combobox", { name: "지역" }).click()
    await userEvent.keyboard("ㄱㅇ")
    await expect
      .poll(() => optionNames(screen))
      .toEqual(["부산광역시", "대구광역시", "강원특별자치도"])
    await userEvent.keyboard("{Backspace}{Backspace}ㅅㅇ")
    await expect.poll(() => optionNames(screen)).toEqual(["서울특별시"])
  })

  test("marks the matched text while each option keeps its full label as its name", async () => {
    const screen = await render(<Combobox options={options} aria-label="지역" />)
    await screen.getByRole("combobox", { name: "지역" }).click()
    await userEvent.keyboard("광역")
    const busan = screen.getByRole("option", { name: "부산광역시" })
    await expect.element(busan).toBeVisible()
    expect(busan.element().querySelector("mark")?.textContent).toBe("광역")
  })

  // Chromium's IME through CDP: the same composition events and input events a Korean keyboard produces.
  const ime = () => {
    const session = cdp() as unknown as {
      send: (method: string, params: object) => Promise<unknown>
    }
    return {
      compose: (text: string) =>
        session.send("Input.imeSetComposition", {
          text,
          selectionStart: text.length,
          selectionEnd: text.length,
        }),
      commit: (text: string) => session.send("Input.insertText", { text }),
    }
  }

  test("typing Hangul through an IME keeps each syllable whole and filters while it composes", async () => {
    const screen = await render(<Combobox options={options} aria-label="지역" />)
    const input = screen.getByRole("combobox", { name: "지역" })
    await input.click()
    const { compose, commit } = ime()

    await compose("ㅂ")
    await expect
      .poll(() => optionNames(screen))
      .toEqual(["서울특별시", "부산광역시", "강원특별자치도"])
    await compose("부")
    await compose("붓")
    await expect.element(input).toHaveValue("붓")
    await expect.poll(() => optionNames(screen)).toEqual(["부산광역시"])
    await commit("부")
    await compose("사")
    await commit("사")
    await expect.element(input).toHaveValue("부사")
    await expect.poll(() => optionNames(screen)).toEqual(["부산광역시"])
  })

  test("an initial-consonant query narrows the list before its last letter is committed", async () => {
    const screen = await render(<Combobox options={options} aria-label="지역" />)
    await screen.getByRole("combobox", { name: "지역" }).click()
    const { compose, commit } = ime()
    await compose("ㄱ")
    await commit("ㄱ")
    await compose("ㅇ")
    await expect
      .poll(() => optionNames(screen))
      .toEqual(["부산광역시", "대구광역시", "강원특별자치도"])
  })

  test("Enter that finishes an IME composition doesn't choose the highlighted option", async () => {
    const onValueChange = vi.fn()
    const screen = await render(
      <Combobox options={options} aria-label="지역" onValueChange={onValueChange} />,
    )
    const input = screen.getByRole("combobox", { name: "지역" })
    await input.click()
    await userEvent.keyboard("부산")
    await expect.poll(() => optionNames(screen)).toEqual(["부산광역시"])

    // What Chromium sends for Enter while a Korean syllable is composing.
    const composingEnter = new KeyboardEvent("keydown", {
      key: "Enter",
      bubbles: true,
      cancelable: true,
      isComposing: true,
    })
    Object.defineProperty(composingEnter, "keyCode", { value: 229 })
    Object.defineProperty(composingEnter, "which", { value: 229 })
    input.element().dispatchEvent(composingEnter)

    await expect.element(screen.getByRole("option", { name: "부산광역시" })).toBeVisible()
    expect(onValueChange).not.toHaveBeenCalled()
  })

  test("choosing an option with the pointer reports its value and puts its label in the input", async () => {
    const onValueChange = vi.fn()
    const screen = await render(
      <Combobox options={options} aria-label="지역" onValueChange={onValueChange} />,
    )
    const input = screen.getByRole("combobox", { name: "지역" })
    await input.click()
    await userEvent.keyboard("대구")
    await screen.getByRole("option", { name: "대구광역시" }).click()
    expect(onValueChange).toHaveBeenLastCalledWith("daegu")
    await expect.element(input).toHaveValue("대구광역시")
    await expect.element(screen.getByRole("listbox")).not.toBeInTheDocument()
  })

  test("arrow keys and Enter choose an option; Escape closes the list", async () => {
    const onValueChange = vi.fn()
    const screen = await render(
      <Combobox options={options} aria-label="지역" onValueChange={onValueChange} />,
    )
    const input = screen.getByRole("combobox", { name: "지역" })
    await input.click()
    await userEvent.keyboard("ㄱㅇ")
    await expect.poll(() => optionNames(screen)).toHaveLength(3)
    await userEvent.keyboard("{ArrowDown}{Enter}")
    await expect.poll(() => onValueChange.mock.lastCall?.[0]).toMatch(/^(busan|daegu)$/)
    await expect.element(input).toHaveFocus()

    await userEvent.keyboard("{ArrowDown}")
    await expect.element(screen.getByRole("listbox")).toBeVisible()
    await userEvent.keyboard("{Escape}")
    await expect.element(screen.getByRole("listbox")).not.toBeInTheDocument()
  })

  test("a disabled option can't be chosen", async () => {
    const onValueChange = vi.fn()
    const screen = await render(
      <Combobox options={options} aria-label="지역" onValueChange={onValueChange} />,
    )
    await screen.getByRole("combobox", { name: "지역" }).click()
    await userEvent.keyboard("폐쇄")
    const closed = screen.getByRole("option", { name: "폐쇄된 지역" })
    await expect.element(closed).toHaveAttribute("aria-disabled", "true")
    await closed.click({ force: true })
    expect(onValueChange).not.toHaveBeenCalled()
  })

  test("the clear button empties the selection and the text", async () => {
    const onValueChange = vi.fn()
    const screen = await render(
      <Combobox
        options={options}
        aria-label="지역"
        defaultValue="seoul"
        clearable
        clearLabel="지우기"
        onValueChange={onValueChange}
      />,
    )
    const input = screen.getByRole("combobox", { name: "지역" })
    await expect.element(input).toHaveValue("서울특별시")
    await screen.getByRole("button", { name: "지우기" }).click()
    await expect.element(input).toHaveValue("")
    expect(onValueChange).toHaveBeenLastCalledWith(null)
  })

  test("a form submits the chosen value, not its label", async () => {
    const onSubmit = vi.fn((event: SubmitEvent) => event.preventDefault())
    const screen = await render(
      <form onSubmit={(event) => onSubmit(event.nativeEvent as SubmitEvent)}>
        <Combobox options={options} aria-label="지역" name="region" defaultValue="busan" />
        <button type="submit">Save</button>
      </form>,
    )
    await screen.getByRole("button", { name: "Save" }).click()
    const form = onSubmit.mock.calls[0][0].target as HTMLFormElement
    expect(new FormData(form).get("region")).toBe("busan")
  })

  test("invalid sets aria-invalid and aria-describedby links the message", async () => {
    const screen = await render(
      <>
        <Combobox options={options} aria-label="지역" invalid aria-describedby="region-error" />
        <p id="region-error">지역을 선택하세요.</p>
      </>,
    )
    const input = screen.getByRole("combobox", { name: "지역" })
    await expect.element(input).toHaveAttribute("aria-invalid", "true")
    await expect.element(input).toHaveAccessibleDescription("지역을 선택하세요.")
  })

  test("disabled leaves the tab order", async () => {
    const screen = await render(
      <>
        <button type="button">Before</button>
        <Combobox options={options} aria-label="지역" disabled />
        <button type="button">After</button>
      </>,
    )
    await screen.getByRole("button", { name: "Before" }).click()
    await userEvent.tab()
    await expect.element(screen.getByRole("button", { name: "After" })).toHaveFocus()
  })
})
