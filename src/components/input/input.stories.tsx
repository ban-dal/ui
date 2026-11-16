import type { Meta, StoryObj } from "@storybook/react-vite"
import { fn } from "storybook/test"
import { defaultImplementation, implementations, type ImplementationId } from "../implementations"
import { inputImplementations, inputSizes, inputTypes, type InputProps } from "."

function InputFor({ impl, ...props }: InputProps & { impl: ImplementationId }) {
  const Input = inputImplementations[impl]
  return <Input {...props} />
}

const meta = {
  title: "Atoms/Input",
  component: inputImplementations[defaultImplementation],
  render: (args, { globals }) => <InputFor impl={globals.impl ?? defaultImplementation} {...args} />,
  args: {
    "aria-label": "Name",
    placeholder: "Hollis Grant",
    size: "md",
    type: "text",
    onValueChange: fn(),
  },
  argTypes: {
    size: { control: "inline-radio", options: inputSizes },
    type: { control: "select", options: inputTypes },
  },
  decorators: [(Story) => <div className="w-72">{Story()}</div>],
} satisfies Meta<InputProps>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Sizes: Story = {
  render: (args, { globals }) => (
    <div className="flex flex-col gap-3">
      {inputSizes.map((size) => (
        <InputFor key={size} impl={globals.impl ?? defaultImplementation} {...args} size={size} aria-label={size} placeholder={size} />
      ))}
    </div>
  ),
}

export const Invalid: Story = {
  args: { "aria-label": "Email", type: "email", defaultValue: "hollis@", invalid: true, "aria-describedby": "email-error" },
  render: (args, { globals }) => (
    <div className="flex flex-col gap-1.5">
      <InputFor impl={globals.impl ?? defaultImplementation} {...args} />
      <p id="email-error" className="text-sm text-error">
        Enter an email address like hollis@example.com.
      </p>
    </div>
  ),
}

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "Hollis Grant" },
}

export const ReadOnly: Story = {
  args: { "aria-label": "Profile URL", readOnly: true, defaultValue: "example.com/hollis" },
}

export const Addons: Story = {
  args: { "aria-label": "Website", placeholder: "example", startAddon: "https://", endAddon: ".com" },
}

export const Clearable: Story = {
  args: { "aria-label": "Search", type: "search", placeholder: "Search people", defaultValue: "Hollis", clearable: true, clearLabel: "Clear search" },
}

export const Comparison: Story = {
  parameters: { layout: "padded" },
  decorators: [],
  render: (args) => (
    <div className="flex flex-wrap gap-6">
      {implementations.map(({ id, title }) => (
        <section key={id} aria-labelledby={`${id}-title`} className="flex w-80 flex-col gap-3 rounded-lg border border-default p-4">
          <h2 id={`${id}-title`} className="text-sm font-semibold text-default">
            {title}
          </h2>
          <InputFor impl={id} {...args} aria-label={`${title} default`} />
          <InputFor impl={id} {...args} aria-label={`${title} invalid`} defaultValue="hollis@" invalid />
          <InputFor impl={id} {...args} aria-label={`${title} disabled`} defaultValue="Disabled" disabled />
          <InputFor impl={id} {...args} aria-label={`${title} read-only`} defaultValue="Read-only" readOnly />
          <InputFor impl={id} {...args} aria-label={`${title} website`} placeholder="example" startAddon="https://" endAddon=".com" />
          <InputFor impl={id} {...args} aria-label={`${title} search`} defaultValue="Hollis" clearable clearLabel={`Clear ${title} search`} />
        </section>
      ))}
    </div>
  ),
}
