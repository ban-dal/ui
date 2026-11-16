import { describe, expect, test, vi } from "vitest"
import { userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import { buttonImplementations, buttonVariants } from "."

const deferred = () => {
  let resolve!: () => void
  const promise = new Promise<void>((r) => (resolve = r))
  return { promise, resolve }
}

describe.each(Object.entries(buttonImplementations))("Button contract: %s", (impl, Button) => {
  test("renders a native button named by its text, type=button, with no disabled state", async () => {
    const screen = await render(<Button>Save</Button>)
    const button = screen.getByRole("button", { name: "Save" })
    await expect.element(button).toHaveAttribute("type", "button")
    await expect.element(button).not.toHaveAttribute("aria-disabled")
    await expect.element(button).not.toHaveAttribute("disabled")
  })

  test("click, Enter and Space each run onClick", async () => {
    const onClick = vi.fn()
    const screen = await render(<Button onClick={onClick}>Save</Button>)
    const button = screen.getByRole("button", { name: "Save" })
    await button.click()
    await userEvent.keyboard("{Enter}")
    await userEvent.keyboard(" ")
    expect(onClick).toHaveBeenCalledTimes(3)
  })

  test("disabled leaves the tab order and ignores clicks", async () => {
    const onClick = vi.fn()
    const screen = await render(
      <>
        <button type="button">Before</button>
        <Button disabled onClick={onClick}>
          Save
        </Button>
        <button type="button">After</button>
      </>,
    )
    await screen.getByRole("button", { name: "Before" }).click()
    await userEvent.tab()
    await expect.element(screen.getByRole("button", { name: "After" })).toHaveFocus()
    screen.getByRole("button", { name: "Save" }).element().dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }))
    expect(onClick).not.toHaveBeenCalled()
  })

  test("focusableWhenDisabled stays in the tab order with aria-disabled and ignores presses", async () => {
    const onClick = vi.fn()
    const onSubmit = vi.fn((event: SubmitEvent) => event.preventDefault())
    const screen = await render(
      <form onSubmit={(event) => onSubmit(event.nativeEvent as SubmitEvent)}>
        <button type="button">Before</button>
        <Button type="submit" disabled focusableWhenDisabled onClick={onClick}>
          Publish
        </Button>
      </form>,
    )
    await screen.getByRole("button", { name: "Before" }).click()
    await userEvent.tab()
    const button = screen.getByRole("button", { name: "Publish" })
    await expect.element(button).toHaveFocus()
    await expect.element(button).toHaveAttribute("aria-disabled", "true")
    await userEvent.keyboard("{Enter}")
    await userEvent.keyboard(" ")
    button.element().dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }))
    expect(onClick).not.toHaveBeenCalled()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  test("type=submit submits its form", async () => {
    const onSubmit = vi.fn((event: SubmitEvent) => event.preventDefault())
    const screen = await render(
      <form onSubmit={(event) => onSubmit(event.nativeEvent as SubmitEvent)}>
        <Button type="submit">Subscribe</Button>
      </form>,
    )
    await screen.getByRole("button", { name: "Subscribe" }).click()
    expect(onSubmit).toHaveBeenCalledOnce()
  })

  test("a returned Promise makes it busy, keeps focus and ignores presses until it settles", async () => {
    const action = deferred()
    const onClick = vi.fn(() => action.promise)
    const screen = await render(<Button onClick={onClick}>Save</Button>)
    const button = screen.getByRole("button", { name: "Save" })
    await button.click()
    await expect.element(button).toHaveAttribute("aria-busy", "true")
    await expect.element(button).toHaveAttribute("aria-disabled", "true")
    await expect.element(button).toHaveAttribute("data-pending")
    await expect.element(button).toHaveFocus()
    await userEvent.keyboard("{Enter}")
    expect(onClick).toHaveBeenCalledOnce()
    action.resolve()
    await expect.element(button).not.toHaveAttribute("aria-busy")
    await expect.element(button).not.toHaveAttribute("aria-disabled")
    await expect.element(button).toHaveFocus()
  })

  test("looks the same as its reference screenshot", async () => {
    const screen = await render(
      <div data-testid="gallery" className="inline-flex flex-wrap gap-2 bg-white p-4">
        {buttonVariants.map((variant) => (
          <Button key={variant} variant={variant}>
            {variant}
          </Button>
        ))}
        <Button disabled>disabled</Button>
      </div>,
    )
    await expect.element(screen.getByTestId("gallery")).toMatchScreenshot(`button-${impl}`)
  })
})
