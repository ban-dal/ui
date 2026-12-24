import { useState } from "react"
import { describe, expect, test, vi } from "vitest"
import { userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import { Input, type InputProps } from "."

describe("Input", () => {
  test("typing reports each new value", async () => {
    const onValueChange = vi.fn()
    const screen = await render(<Input aria-label="Name" onValueChange={onValueChange} />)
    await screen.getByRole("textbox", { name: "Name" }).click()
    await userEvent.keyboard("ab")
    expect(onValueChange.mock.calls.map(([value]) => value)).toEqual(["a", "ab"])
  })

  test("a controlled input keeps every keystroke", async () => {
    function Controlled() {
      const [value, setValue] = useState("")
      return <Input aria-label="Name" value={value} onValueChange={setValue} />
    }
    const screen = await render(<Controlled />)
    const input = screen.getByRole("textbox", { name: "Name" })
    await input.click()
    await userEvent.keyboard("hello")
    await expect.element(input).toHaveValue("hello")
  })

  test("is named by aria-label and described by aria-describedby", async () => {
    const screen = await render(
      <>
        <Input aria-label="Email" aria-describedby="email-hint" />
        <p id="email-hint">We only use it for receipts.</p>
      </>,
    )
    const input = screen.getByRole("textbox", { name: "Email" })
    await expect.element(input).toHaveAccessibleDescription("We only use it for receipts.")
  })

  test("invalid sets aria-invalid, and leaving it out sets none", async () => {
    const screen = await render(
      <>
        <Input aria-label="Wrong" invalid />
        <Input aria-label="Fine" />
      </>,
    )
    await expect
      .element(screen.getByRole("textbox", { name: "Wrong" }))
      .toHaveAttribute("aria-invalid", "true")
    await expect
      .element(screen.getByRole("textbox", { name: "Fine" }))
      .not.toHaveAttribute("aria-invalid")
  })

  test("disabled leaves the tab order", async () => {
    const screen = await render(
      <>
        <button type="button">Before</button>
        <Input aria-label="Name" disabled />
        <button type="button">After</button>
      </>,
    )
    await screen.getByRole("button", { name: "Before" }).click()
    await userEvent.tab()
    await expect.element(screen.getByRole("button", { name: "After" })).toHaveFocus()
  })

  test("readOnly stays focusable but keeps its value", async () => {
    const screen = await render(
      <>
        <button type="button">Before</button>
        <Input aria-label="Profile URL" readOnly defaultValue="example.com/hollis" />
      </>,
    )
    await screen.getByRole("button", { name: "Before" }).click()
    await userEvent.tab()
    const input = screen.getByRole("textbox", { name: "Profile URL" })
    await expect.element(input).toHaveFocus()
    await userEvent.keyboard("x")
    await expect.element(input).toHaveValue("example.com/hollis")
  })

  test("the clear button shows only while there is text, empties it, reports it and returns focus", async () => {
    const onValueChange = vi.fn()
    const screen = await render(
      <Input
        aria-label="Search"
        clearable
        clearLabel="Clear search"
        onValueChange={onValueChange}
      />,
    )
    const input = screen.getByRole("textbox", { name: "Search" })
    const clear = screen.getByRole("button", { name: "Clear search" })
    await expect.element(clear).not.toBeInTheDocument()

    await input.click()
    await userEvent.keyboard("cats")
    await clear.click()

    await expect.element(input).toHaveValue("")
    await expect.element(input).toHaveFocus()
    await expect.element(clear).not.toBeInTheDocument()
    expect(onValueChange).toHaveBeenLastCalledWith("")
  })

  test("clearing a controlled input updates its owner", async () => {
    function Controlled(props: InputProps) {
      const [value, setValue] = useState("cats")
      return <Input {...props} value={value} onValueChange={setValue} />
    }
    const screen = await render(
      <Controlled aria-label="Search" clearable clearLabel="Clear search" />,
    )
    await screen.getByRole("button", { name: "Clear search" }).click()
    await expect.element(screen.getByRole("textbox", { name: "Search" })).toHaveValue("")
  })

  test("the clear button stays hidden while the input is disabled or read-only", async () => {
    const screen = await render(
      <>
        <Input
          aria-label="Disabled"
          clearable
          clearLabel="Clear disabled"
          disabled
          defaultValue="text"
        />
        <Input
          aria-label="Read only"
          clearable
          clearLabel="Clear read only"
          readOnly
          defaultValue="text"
        />
      </>,
    )
    await expect.element(screen.getByRole("textbox", { name: "Read only" })).toHaveValue("text")
    await expect
      .element(screen.getByRole("button", { name: "Clear disabled" }))
      .not.toBeInTheDocument()
    await expect
      .element(screen.getByRole("button", { name: "Clear read only" }))
      .not.toBeInTheDocument()
  })
})
