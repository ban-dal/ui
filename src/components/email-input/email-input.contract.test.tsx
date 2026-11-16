import { describe, expect, test, vi } from "vitest"
import { userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import { emailInputImplementations } from "."

const domains = ["naver.com", "nate.com", "gmail.com"]

const optionNames = (screen: Awaited<ReturnType<typeof render>>) =>
  screen.getByRole("option").elements().map((option) => option.textContent)

describe.each(Object.entries(emailInputImplementations))("EmailInput contract: %s", (_impl, EmailInput) => {
  test("suggests domains once @ is typed and narrows them as the domain is typed", async () => {
    const screen = await render(<EmailInput domains={domains} aria-label="이메일" />)
    await screen.getByRole("combobox", { name: "이메일" }).click()
    await userEvent.keyboard("kim")
    await expect.element(screen.getByRole("listbox")).not.toBeInTheDocument()
    await userEvent.keyboard("@")
    await expect.poll(() => optionNames(screen)).toEqual(["kim@naver.com", "kim@nate.com", "kim@gmail.com"])
    await userEvent.keyboard("na")
    await expect.poll(() => optionNames(screen)).toEqual(["kim@naver.com", "kim@nate.com"])
  })

  test("choosing a suggestion with the pointer fills in the whole address", async () => {
    const onValueChange = vi.fn()
    const screen = await render(<EmailInput domains={domains} aria-label="이메일" onValueChange={onValueChange} />)
    const input = screen.getByRole("combobox", { name: "이메일" })
    await input.click()
    await userEvent.keyboard("kim@g")
    await screen.getByRole("option", { name: "kim@gmail.com" }).click()
    await expect.element(input).toHaveValue("kim@gmail.com")
    expect(onValueChange).toHaveBeenLastCalledWith("kim@gmail.com")
    await expect.element(screen.getByRole("listbox")).not.toBeInTheDocument()
  })

  test("arrow keys and Enter fill in a suggestion; Escape closes the list and keeps the text", async () => {
    const screen = await render(<EmailInput domains={domains} aria-label="이메일" />)
    const input = screen.getByRole("combobox", { name: "이메일" })
    await input.click()
    await userEvent.keyboard("kim@na")
    await expect.poll(() => optionNames(screen)).toHaveLength(2)
    await userEvent.keyboard("{ArrowDown}{Enter}")
    await expect.element(input).toHaveValue("kim@naver.com")
    await expect.element(input).toHaveFocus()

    await userEvent.keyboard("{Backspace}")
    await expect.element(screen.getByRole("listbox")).toBeVisible()
    await userEvent.keyboard("{Escape}")
    await expect.element(screen.getByRole("listbox")).not.toBeInTheDocument()
    await expect.element(input).toHaveValue("kim@naver.co")
  })

  test("an address on another domain is kept as typed, and Enter submits it", async () => {
    const onSubmit = vi.fn((event: SubmitEvent) => event.preventDefault())
    const onValueChange = vi.fn()
    const screen = await render(
      <form onSubmit={(event) => onSubmit(event.nativeEvent as SubmitEvent)}>
        <EmailInput domains={domains} aria-label="이메일" name="email" onValueChange={onValueChange} />
        {/* Base UI renders a second, hidden text input, which stops a form without a submit button from submitting on Enter. */}
        <button type="submit">Sign up</button>
      </form>,
    )
    const input = screen.getByRole("combobox", { name: "이메일" })
    await input.click()
    await userEvent.keyboard("kim@na")
    await expect.poll(() => optionNames(screen)).toHaveLength(2)
    await userEvent.keyboard("{Backspace}{Backspace}company.co.kr")
    await expect.element(screen.getByRole("listbox")).not.toBeInTheDocument()
    expect(onValueChange).toHaveBeenLastCalledWith("kim@company.co.kr")

    await userEvent.keyboard("{Enter}")
    await expect.element(input).toHaveValue("kim@company.co.kr")
    await expect.poll(() => onSubmit.mock.calls.length).toBe(1)
    const form = onSubmit.mock.calls[0][0].target as HTMLFormElement
    expect(new FormData(form).get("email")).toBe("kim@company.co.kr")
  })
})
