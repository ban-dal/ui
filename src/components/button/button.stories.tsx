import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn, userEvent, within } from "storybook/test"
import { defaultImplementation, implementations, type ImplementationId } from "../implementations"
import { buttonImplementations, buttonSizes, buttonVariants, type ButtonProps } from "."

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function ButtonFor({ impl, ...props }: ButtonProps & { impl: ImplementationId }) {
  const Button = buttonImplementations[impl]
  return <Button {...props} />
}

const meta = {
  title: "Atoms/Button",
  component: buttonImplementations[defaultImplementation],
  render: (args, { globals }) => <ButtonFor impl={globals.impl ?? defaultImplementation} {...args} />,
  args: {
    children: "Button",
    variant: "default",
    size: "md",
    onClick: fn(),
  },
  argTypes: {
    variant: { control: "select", options: buttonVariants },
    size: { control: "inline-radio", options: buttonSizes },
  },
} satisfies Meta<ButtonProps>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ args, canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Button" }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}

export const Variants: Story = {
  render: (args, { globals }) => (
    <div className="flex flex-wrap items-center gap-3">
      {buttonVariants.map((variant) => (
        <ButtonFor key={variant} impl={globals.impl ?? defaultImplementation} {...args} variant={variant}>
          {variant}
        </ButtonFor>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: (args, { globals }) => (
    <div className="flex flex-wrap items-center gap-3">
      {buttonSizes.map((size) => (
        <ButtonFor key={size} impl={globals.impl ?? defaultImplementation} {...args} size={size}>
          {size}
        </ButtonFor>
      ))}
    </div>
  ),
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const FocusableWhenDisabled: Story = {
  args: { disabled: true, focusableWhenDisabled: true, "aria-describedby": "publish-hint", children: "Publish" },
  render: (args, { globals }) => (
    <div className="flex items-center gap-3">
      <ButtonFor impl={globals.impl ?? defaultImplementation} {...args} />
      <p id="publish-hint" className="text-sm text-neutral-700">
        Add a title to publish.
      </p>
    </div>
  ),
}

export const Pending: Story = {
  args: { children: "Save", onClick: fn(() => wait(1500)) },
}

export const Comparison: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="grid gap-6 sm:grid-cols-2">
      {implementations.map(({ id, title }) => (
        <section key={id} aria-labelledby={`${id}-title`} className="flex flex-col gap-3 rounded-lg border border-neutral-300 p-4">
          <h2 id={`${id}-title`} className="text-sm font-semibold text-neutral-900">
            {title}
          </h2>
          <div className="flex flex-wrap gap-2">
            {buttonVariants.map((variant) => (
              <ButtonFor key={variant} impl={id} {...args} variant={variant}>
                {variant}
              </ButtonFor>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <ButtonFor impl={id} {...args} disabled>
              Disabled
            </ButtonFor>
            <ButtonFor impl={id} {...args} disabled focusableWhenDisabled>
              Focusable disabled
            </ButtonFor>
            <ButtonFor impl={id} {...args} onClick={() => wait(1500)}>
              Pending on click
            </ButtonFor>
          </div>
        </section>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const { title } of implementations) {
      const section = within(within(canvasElement).getByRole("region", { name: title }))
      await expect(section.getAllByRole("button")).toHaveLength(buttonVariants.length + 3)
    }
  },
}
