import type { Meta, StoryObj } from "@storybook/react-vite"
import { fn } from "storybook/test"
import { defaultImplementation, implementations, type ImplementationId } from "../implementations"
import { emailInputImplementations, type EmailInputProps } from "."

function EmailInputFor({ impl, ...props }: EmailInputProps & { impl: ImplementationId }) {
  const EmailInput = emailInputImplementations[impl]
  return <EmailInput {...props} />
}

const meta = {
  title: "Atoms/EmailInput",
  component: emailInputImplementations[defaultImplementation],
  render: (args, { globals }) => <EmailInputFor impl={globals.impl ?? defaultImplementation} {...args} />,
  args: {
    "aria-label": "이메일",
    placeholder: "name@example.com",
    clearLabel: "지우기",
    onValueChange: fn(),
  },
  decorators: [(Story) => <div className="w-72">{Story()}</div>],
} satisfies Meta<EmailInputProps>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Clearable: Story = {
  args: { clearable: true, defaultValue: "kim@naver.com" },
}

export const Invalid: Story = {
  args: { invalid: true, defaultValue: "kim@", "aria-describedby": "email-error" },
  render: (args, { globals }) => (
    <div className="flex flex-col gap-1.5">
      <EmailInputFor impl={globals.impl ?? defaultImplementation} {...args} />
      <p id="email-error" className="text-sm text-error">
        이메일 주소를 확인하세요.
      </p>
    </div>
  ),
}

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "kim@naver.com" },
}

// Opens the list so the a11y checks see the listbox, its options and the marked matches.
export const Open: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox"), "kim@")
  },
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
          <EmailInputFor impl={id} {...args} aria-label={`${title} 이메일`} clearable />
          <EmailInputFor impl={id} {...args} aria-label={`${title} 비활성`} disabled defaultValue="kim@naver.com" />
        </section>
      ))}
    </div>
  ),
}
