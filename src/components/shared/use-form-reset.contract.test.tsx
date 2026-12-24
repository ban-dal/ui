import { type ReactNode } from "react"
import { expect, it } from "vitest"
import { userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import {
  Autocomplete,
  AutocompleteInput,
  Checkbox,
  CheckboxGroup,
  ColorPicker,
  ColorPickerInput,
  Combobox,
  DateInput,
  DatePicker,
  DatePickerInput,
  EmailInput,
  NumberField,
  NumberFieldInput,
  OTPInput,
  OTPInputSlot,
  Radio,
  RadioGroup,
  Rating,
  SegmentedControl,
  SegmentedControlItem,
  Select,
  SelectContent,
  SelectItem,
  SelectItemText,
  SelectTrigger,
  SelectValue,
  Slider,
  SliderControl,
  SliderThumb,
  SliderTrack,
  Switch,
  TimeInput,
  TokenInput,
} from "../../index"

type Screen = Awaited<ReturnType<typeof render>>
const submitted = (screen: Screen) =>
  new FormData(screen.container.querySelector("form")!).getAll("value")
const type = (name: string, keys: string) => async (screen: Screen) => {
  screen.getByRole("spinbutton", { name }).element().focus()
  await userEvent.keyboard(keys)
}
const options = [
  { value: "a", label: "가" },
  { value: "b", label: "나" },
]

const cases: [string, ReactNode, (screen: Screen) => Promise<void>, string, string][] = [
  [
    "Select",
    <Select key="select" name="value" defaultValue="a">
      <SelectTrigger aria-label="항목">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map(({ value, label }) => (
          <SelectItem key={value} value={value}>
            <SelectItemText>{label}</SelectItemText>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>,
    async (screen) => {
      screen.getByRole("combobox").element().focus()
      await userEvent.keyboard("{Enter}{ArrowDown}{Enter}")
    },
    "a",
    "b",
  ],
  [
    "Combobox",
    <Combobox key="combobox" aria-label="항목" name="value" defaultValue="a" options={options} />,
    async (screen) => {
      await screen.getByRole("combobox").fill("나")
      await userEvent.keyboard("{Enter}")
    },
    "a",
    "b",
  ],
  [
    "DateInput",
    <DateInput key="date" aria-label="날짜" name="value" defaultValue="2026-12-16" />,
    type("일", "25"),
    "2026-12-16",
    "2026-12-25",
  ],
  [
    "TimeInput",
    <TimeInput key="time" aria-label="시각" name="value" defaultValue="10:15" />,
    type("분", "45"),
    "10:15",
    "10:45",
  ],
  [
    "DatePicker",
    <DatePicker key="picker" name="value" defaultValue="2026-12-16">
      <DatePickerInput aria-label="날짜" />
    </DatePicker>,
    type("일", "25"),
    "2026-12-16",
    "2026-12-25",
  ],
  [
    "TokenInput",
    <TokenInput key="token" aria-label="태그" name="value" defaultValue={["a"]} />,
    async (screen) => {
      await screen.getByRole("button", { name: "a 삭제" }).click()
      await userEvent.keyboard("b{Enter}")
    },
    "a",
    "b",
  ],
  [
    "Rating",
    <Rating key="rating" aria-label="평점" name="value" defaultValue={3} />,
    (screen) => screen.getByRole("radio", { name: "5점" }).click(),
    "3",
    "5",
  ],
  [
    "ColorPicker",
    <ColorPicker key="color" name="value" defaultValue="#112233">
      <ColorPickerInput />
    </ColorPicker>,
    (screen) => screen.getByRole("textbox").fill("#ff0000"),
    "#112233",
    "#ff0000",
  ],
  [
    "Slider",
    <Slider key="slider" name="value" min={10}>
      <SliderControl>
        <SliderTrack>
          <SliderThumb aria-label="음량" />
        </SliderTrack>
      </SliderControl>
    </Slider>,
    async (screen) => {
      screen.getByRole("slider").element().focus()
      await userEvent.keyboard("{ArrowRight}")
    },
    "10",
    "11",
  ],
  [
    "NumberField",
    <NumberField key="number" name="value" defaultValue={1}>
      <NumberFieldInput aria-label="수량" />
    </NumberField>,
    async (screen) => {
      screen.getByRole("textbox").element().focus()
      await userEvent.keyboard("{ArrowUp}")
    },
    "1",
    "2",
  ],
  [
    "OTPInput",
    <OTPInput key="otp" name="value" length={2} defaultValue="12">
      <OTPInputSlot aria-label="1번째" />
      <OTPInputSlot aria-label="2번째" />
    </OTPInput>,
    async (screen) => {
      screen.getByRole("textbox").first().element().focus()
      await userEvent.keyboard("98")
    },
    "12",
    "98",
  ],
  [
    "EmailInput",
    <EmailInput key="email" aria-label="이메일" name="value" defaultValue="a@a.com" />,
    (screen) => screen.getByRole("combobox").fill("b@b.com"),
    "a@a.com",
    "b@b.com",
  ],
  [
    "Autocomplete",
    <Autocomplete key="autocomplete" name="value" defaultValue="a" items={[]}>
      <AutocompleteInput aria-label="검색" />
    </Autocomplete>,
    (screen) => screen.getByRole("combobox").fill("b"),
    "a",
    "b",
  ],
]

// 필수 7/10 (빈도 2 + 치명도 5): 실패하면 초기화한 폼에 지운 줄 알았던 값이 남아 그대로 저장된다.
it.each(cases)(
  "%s의 값을 바꾼 뒤 폼을 초기화하면 defaultValue를 제출한다",
  async (_name, control, change, initial, changed) => {
    const screen = await render(
      <form>
        {control}
        <button type="reset">초기화</button>
      </form>,
    )
    await change(screen)
    await expect.poll(() => submitted(screen)).toEqual([changed])
    await screen.getByRole("button", { name: "초기화" }).click()
    await expect.poll(() => submitted(screen)).toEqual([initial])
  },
)

type State = [submitted: string[], shown: string]
const switches: [string, ReactNode, (screen: Screen) => Promise<void>, State, State][] = [
  [
    "Switch",
    <Switch key="switch" name="value" aria-label="알림" />,
    (screen) => screen.getByRole("switch").click(),
    [[], ""],
    [["on"], "알림"],
  ],
  [
    "Checkbox",
    <Checkbox key="checkbox" name="value" aria-label="동의" />,
    (screen) => screen.getByRole("checkbox").click(),
    [[], ""],
    [["on"], "동의"],
  ],
  [
    "CheckboxGroup",
    <CheckboxGroup key="checkboxes" defaultValue={["a"]}>
      <Checkbox name="value" value="a" aria-label="가" />
      <Checkbox name="value" value="b" aria-label="나" />
    </CheckboxGroup>,
    (screen) => screen.getByRole("checkbox", { name: "나" }).click(),
    [["a"], "가"],
    [["a", "b"], "가나"],
  ],
  [
    "RadioGroup",
    <RadioGroup key="radio" name="value" defaultValue="a">
      <Radio value="a" aria-label="가" />
      <Radio value="b" aria-label="나" />
    </RadioGroup>,
    (screen) => screen.getByRole("radio", { name: "나" }).click(),
    [["a"], "가"],
    [["b"], "나"],
  ],
  [
    "SegmentedControl",
    <SegmentedControl key="segmented" name="value" defaultValue="a">
      <SegmentedControlItem value="a" aria-label="가">
        가
      </SegmentedControlItem>
      <SegmentedControlItem value="b" aria-label="나">
        나
      </SegmentedControlItem>
    </SegmentedControl>,
    (screen) => screen.getByRole("radio", { name: "나" }).click(),
    [["a"], "가"],
    [["b"], "나"],
  ],
]
/** 스크린 리더와 화면에 켜진 것으로 표시되는 항목의 이름 */
const shown = (screen: Screen) =>
  Array.from(screen.container.querySelectorAll('[aria-checked="true"]'), (item) =>
    item.getAttribute("aria-label"),
  ).join("")

// 필수 7/10 (빈도 3 + 치명도 4): 실패하면 화면에는 켜져 있는데 꺼진 값이 저장된다.
it.each(switches)(
  "%s의 값을 바꾼 뒤 폼을 초기화하면 화면과 제출값이 모두 처음으로 돌아간다",
  async (_name, control, change, initial, changed) => {
    const screen = await render(
      <form>
        {control}
        <button type="reset">초기화</button>
      </form>,
    )
    const state = () => [submitted(screen), shown(screen)]
    await change(screen)
    await expect.poll(state).toEqual(changed)
    await screen.getByRole("button", { name: "초기화" }).click()
    await expect.poll(state).toEqual(initial)
  },
)

// 필수 6/10 (빈도 2 + 치명도 4): 실패하면 별 5개로 보이는데 처음 점수인 3점이 저장된다.
it("앱이 3점에서 5점으로 바꾼 Rating은 폼을 초기화해도 5점을 제출한다", async () => {
  const Example = ({ value }: { value: number }) => (
    <form>
      <Rating aria-label="평점" name="value" value={value} />
    </form>
  )
  const screen = await render(<Example value={3} />)
  await screen.rerender(<Example value={5} />)
  screen.container.querySelector("form")!.reset()
  await expect.poll(() => submitted(screen)).toEqual(["5"])
})
