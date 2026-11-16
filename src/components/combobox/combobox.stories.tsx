import type { Meta, StoryObj } from "@storybook/react-vite"
import { fn } from "storybook/test"
import { defaultImplementation, implementations, type ImplementationId } from "../implementations"
import { comboboxImplementations, type ComboboxOption, type ComboboxProps } from "."

const regions: ComboboxOption[] = [
  { value: "seoul", label: "서울특별시" },
  { value: "busan", label: "부산광역시" },
  { value: "daegu", label: "대구광역시" },
  { value: "incheon", label: "인천광역시" },
  { value: "gwangju", label: "광주광역시" },
  { value: "daejeon", label: "대전광역시" },
  { value: "ulsan", label: "울산광역시" },
  { value: "sejong", label: "세종특별자치시" },
  { value: "gyeonggi", label: "경기도" },
  { value: "gangwon", label: "강원특별자치도" },
  { value: "chungbuk", label: "충청북도" },
  { value: "chungnam", label: "충청남도" },
  { value: "jeonbuk", label: "전북특별자치도" },
  { value: "jeonnam", label: "전라남도" },
  { value: "gyeongbuk", label: "경상북도" },
  { value: "gyeongnam", label: "경상남도" },
  { value: "jeju", label: "제주특별자치도" },
]

const frameworks: ComboboxOption[] = [
  { value: "next", label: "Next.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
  { value: "nuxt", label: "Nuxt" },
  { value: "sveltekit", label: "SvelteKit" },
  { value: "qwik", label: "Qwik City", disabled: true },
]

function ComboboxFor({ impl, ...props }: ComboboxProps & { impl: ImplementationId }) {
  const Combobox = comboboxImplementations[impl]
  return <Combobox {...props} />
}

const meta = {
  title: "Atoms/Combobox",
  component: comboboxImplementations[defaultImplementation],
  render: (args, { globals }) => <ComboboxFor impl={globals.impl ?? defaultImplementation} {...args} />,
  args: {
    options: regions,
    "aria-label": "지역",
    placeholder: "지역 검색 (예: ㄱㅇ, 서울)",
    emptyMessage: "일치하는 지역이 없습니다",
    triggerLabel: "지역 목록 열기",
    clearLabel: "지우기",
    onValueChange: fn(),
  },
  decorators: [(Story) => <div className="w-72">{Story()}</div>],
} satisfies Meta<ComboboxProps>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Clearable: Story = {
  args: { clearable: true, defaultValue: "seoul" },
}

export const Latin: Story = {
  args: {
    options: frameworks,
    "aria-label": "Framework",
    placeholder: "Search frameworks",
    emptyMessage: "No frameworks found",
    triggerLabel: "Show frameworks",
  },
}

export const Invalid: Story = {
  args: { invalid: true, "aria-describedby": "region-error" },
  render: (args, { globals }) => (
    <div className="flex flex-col gap-1.5">
      <ComboboxFor impl={globals.impl ?? defaultImplementation} {...args} />
      <p id="region-error" className="text-sm text-error">
        지역을 선택하세요.
      </p>
    </div>
  ),
}

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "busan" },
}

// Opens the list so the a11y checks see the listbox, its options and the marked matches.
export const Open: Story = {
  args: { defaultValue: "seoul" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox"))
    await userEvent.clear(canvas.getByRole("combobox"))
    await userEvent.type(canvas.getByRole("combobox"), "ㄱㅇ")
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
          <ComboboxFor impl={id} {...args} aria-label={`${title} 지역`} clearable />
          <ComboboxFor impl={id} {...args} {...Latin.args} aria-label={`${title} framework`} />
          <ComboboxFor impl={id} {...args} aria-label={`${title} 비활성`} disabled defaultValue="busan" />
        </section>
      ))}
    </div>
  ),
}
