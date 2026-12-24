import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
const read = (p) => readFileSync(p, "utf8")
const types = {}
for (const name of ["button", "input", "table"]) {
  const source = read("src/components/" + name + "/types.ts")
  for (const [, key, values] of source.matchAll(/export const (\w+)s = \[(.*?)\] as const/g))
    types[key[0].toUpperCase() + key.slice(1)] = values.split(", ").join(" | ")
}
const descriptions = {
  children: "안에 표시할 콘텐츠입니다.",
  variant: "동작의 중요도와 용도에 맞는 스타일입니다.",
  size: "컨트롤의 크기입니다.",
  loadingText: "비동기 작업 중 표시하고 읽어 줄 문구입니다.",
  type: "기본 HTML 요소에 전달할 타입입니다.",
  disabled: "사용자 조작을 막습니다.",
  focusableWhenDisabled: "비활성 상태에서도 포커스를 받을 수 있게 합니다.",
  onClick: "클릭 시 실행합니다. Promise를 반환하면 완료될 때까지 다시 실행할 수 없습니다.",
  className: "바깥 요소에 적용할 CSS 클래스입니다.",
  loopFocus: "마지막 항목 다음에 첫 항목으로 이동합니다.",
  "aria-label": "화면에 라벨이 없을 때 제공할 접근 가능한 이름입니다.",
  "aria-labelledby": "이름을 제공하는 요소의 ID입니다.",
  "aria-describedby": "도움말 또는 오류 문구의 ID입니다.",
  label: "컨트롤의 접근 가능한 이름입니다.",
  value: "앱에서 관리하는 현재 값입니다.",
  defaultValue: "처음 렌더링할 때 사용하는 초기값입니다.",
  onValueChange: "새 값을 첫 번째 인자로 받습니다.",
  readOnly: "편집을 막고 내용을 확인할 수 있게 합니다.",
  required: "폼 제출에 필요한 입력으로 지정합니다.",
  name: "폼에 값을 제출할 때 쓰는 키입니다.",
  id: "라벨의 htmlFor와 연결할 ID입니다.",
  invalid: "오류 상태를 표시합니다. aria-describedby로 안내를 연결하세요.",
  placeholder: "값이 비어 있을 때 표시할 예시입니다.",
  clearable: "편집할 수 있는 값이 있을 때 지우기 버튼을 표시합니다.",
  clearLabel: "지우기 버튼의 접근 가능한 이름입니다.",
  triggerLabel: "목록 열기 버튼의 접근 가능한 이름입니다.",
  emptyMessage: "검색 결과가 없을 때 표시할 내용입니다.",
  domains: "@ 뒤에 제안할 도메인을 표시 순서대로 지정합니다.",
  options: "각 항목에 value와 label을 지정하고 필요한 경우 disabled를 추가하세요.",
  onChange: "선택 상태가 바뀌면 실행합니다.",
  orientation: "컨트롤을 가로 또는 세로로 연결합니다.",
  autoComplete: "브라우저에 자동 완성할 정보의 종류를 알립니다.",
  inputMode: "모바일에서 표시할 키보드 종류를 제안합니다.",
  maxLength: "입력 가능한 최대 길이입니다.",
  startAddon: "입력값 앞에 표시할 아이콘이나 단위입니다.",
  endAddon: "입력값 뒤에 표시할 아이콘이나 단위입니다.",
}
const defaults = {
  Table: { variant: "default", size: "regular", striped: false },
  DataTable: {
    variant: "default",
    size: "regular",
    striped: false,
    initialPageSize: 10,
    searchable: true,
    emptyMessage: "표시할 데이터가 없습니다.",
  },
  Button: { variant: "default", size: "md", type: "button", loadingText: "처리 중" },
  Input: { size: "md", type: "text", clearable: false, clearLabel: "Clear" },
  Combobox: {
    size: "md",
    clearable: false,
    clearLabel: "Clear",
    triggerLabel: "Show options",
    emptyMessage: "No results",
  },
  EmailInput: { size: "md", clearable: false, clearLabel: "Clear" },
  Group: { orientation: "horizontal" },
}

const docs = "node_modules/@base-ui/react/docs/react/components/"
const content = ["Popup"]
/** 문서 id마다 읽을 Base UI 문서와, 공개 부품에 대응하는 Base UI 부품을 적는다. */
const base = {
  accordion: [
    "accordion",
    {
      Accordion: ["Root"],
      AccordionItem: ["Item"],
      AccordionTrigger: ["Trigger"],
      AccordionPanel: ["Panel"],
    },
  ],
  "alert-dialog": [
    "alert-dialog",
    { AlertDialog: ["Root"], AlertDialogTrigger: ["Trigger"], AlertDialogContent: content },
  ],
  avatar: ["avatar", { AvatarImage: ["Image"], AvatarFallback: ["Fallback"] }],
  checkbox: [
    "checkbox",
    { Checkbox: ["Root"], CheckboxIndicator: ["Indicator"] },
    ["checkbox-group", { CheckboxGroup: ["CheckboxGroup"] }],
  ],
  collapsible: [
    "collapsible",
    { Collapsible: ["Root"], CollapsibleTrigger: ["Trigger"], CollapsiblePanel: ["Panel"] },
  ],
  command: ["autocomplete", { CommandInput: ["Input"], CommandItem: ["Item"] }],
  dialog: ["dialog", { Dialog: ["Root"], DialogTrigger: ["Trigger"], DialogContent: content }],
  drawer: ["drawer", { Drawer: ["Root"], DrawerTrigger: ["Trigger"], DrawerContent: content }],
  field: [
    "field",
    { Field: ["Root"], FieldLabel: ["Label"], FieldControl: ["Control"], FieldError: ["Error"] },
  ],
  listbox: ["listbox", { Listbox: ["Root"], ListboxList: ["List"], ListboxItem: ["Item"] }],
  menu: [
    "menu",
    {
      Menu: ["Root"],
      MenuTrigger: ["Trigger"],
      MenuContent: content,
      MenuItem: ["Item"],
      MenuCheckboxItem: ["CheckboxItem"],
      MenuRadioGroup: ["RadioGroup"],
      MenuRadioItem: ["RadioItem"],
      MenuFilterProvider: ["FilterProvider"],
      MenuInput: ["Input"],
    },
  ],
  "number-field": ["number-field", { NumberField: ["Root"], NumberFieldScrubArea: ["ScrubArea"] }],
  "otp-input": ["otp-field", { OTPInput: ["Root"] }],
  "password-input": [
    "password-field",
    {
      PasswordInput: ["Root"],
      PasswordInputControl: ["Input"],
      PasswordInputToggle: ["Toggle"],
      PasswordInputToggleIndicator: ["ToggleIndicator"],
    },
  ],
  popover: ["popover", { Popover: ["Root"], PopoverTrigger: ["Trigger"], PopoverContent: content }],
  progress: ["progress", { Progress: ["Root"], ProgressValue: ["Value"] }],
  radio: ["radio-group", { RadioGroup: ["RadioGroup"], Radio: ["Root"] }],
  "segmented-control": [
    "radio-group",
    { SegmentedControl: ["RadioGroup"], SegmentedControlItem: ["Root"] },
  ],
  select: [
    "select",
    {
      Select: ["Root"],
      SelectTrigger: ["Trigger"],
      SelectValue: ["Value"],
      SelectContent: content,
      SelectItem: ["Item"],
      SelectFilterProvider: ["FilterProvider"],
      SelectInput: ["Input"],
    },
  ],
  slider: ["slider", { Slider: ["Root"], SliderValue: ["Value"], SliderThumb: ["Thumb"] }],
  switch: ["switch", { Switch: ["Root"] }],
  tabs: ["tabs", { Tabs: ["Root"], TabsList: ["List"], TabsTab: ["Tab"], TabsPanel: ["Panel"] }],
  toggle: ["toggle", { Toggle: ["Toggle"] }, ["toggle-group", { ToggleGroup: ["ToggleGroup"] }]],
  tooltip: [
    "tooltip",
    {
      TooltipProvider: ["Provider"],
      Tooltip: ["Root"],
      TooltipTrigger: ["Trigger"],
      TooltipContent: content,
    },
  ],
}
/** 부품마다 되풀이되는 속성. 표에는 넣지 않고 문서에서 한 번만 설명한다. */
const shared = new Set(["className", "style", "render", "children", "actionsRef", "ref"])
/** 이름만으로 뜻이 같은 속성은 한국어로 설명한다. */
const translated = new Set([
  "disabled",
  "readOnly",
  "required",
  "name",
  "defaultValue",
  "value",
  "onValueChange",
])
/** 래퍼에서 Base UI와 다르게 정한 기본값 */
const overridden = { TabsList: { activateOnFocus: "true" }, Drawer: { swipeDirection: null } }

/** Base UI 문서의 "### 부품" 아래에 있는 속성 표를 읽는다. */
function baseProps(file, part) {
  const source = read(docs + file + ".md")
    .split("## API reference")
    .at(-1)
    .split("\n## ")[0]
  const section = source.split(/^### /m).find((text) => text.split("\n")[0].trim() === part)
  const table = section?.split("| Prop ")[1]?.split("\n\n")[0]
  if (!table) return []
  return table
    .split("\n")
    .slice(2)
    .map((line) => {
      const [name, type, initial, ...description] = line
        .replaceAll("\\|", "\0")
        .split("|")
        .slice(1, -1)
        .map((cell) => cell.replaceAll("\0", "|").replaceAll("&#xA;", " ").trim())
      const plain = (text) => (text === "-" ? "" : text.replaceAll("`", ""))
      return {
        name: name.replace(/\\?\*$/, "") + (/\*$/.test(name) ? "" : "?"),
        type: plain(type),
        initial: plain(initial),
        description: plain(description.join("|")).replace(/([a-z)])\.([A-Z])/g, "$1. $2"),
      }
    })
    .filter(({ name }) => !shared.has(name.replace("?", "")))
}

/** types.ts의 인터페이스를 이름별로 읽는다. 설명은 JSDoc에서 가져온다. */
function interfaces(path) {
  const found = {}
  for (const [, name, body] of read(path).matchAll(
    /export interface (\w+)(?:<[^{]*?>)?[^{]*\{\n([\s\S]*?)\n\}/g,
  ))
    found[name] = [...body.matchAll(/(?:\/\*\* (.+?) \*\/\s*)?^ {2}([\w?"-]+): (.+)$/gm)].map(
      ([, description = "", prop, type]) => ({ name: prop.replaceAll('"', ""), type, description }),
    )
  return found
}

/** 구현의 구조 분해에서 기본값을 읽는다. */
function defaultsOf(source, component) {
  const signature = source.match(
    new RegExp("export function " + component + "(?:<[^(]*>)?\\(\\{([\\s\\S]*?)\\n?\\}: "),
  )?.[1]
  return Object.fromEntries(
    [...(signature ?? "").matchAll(/(?:^|\s)(\w+)(?:: \w+)? = ("[^"]*"|[\w.[\]]+)(?=,|\s|$)/g)].map(
      ([, name, value]) => [name, value],
    ),
  )
}

/** 예제의 JSX에서 이 컴포넌트의 부품이 놓인 구조를 그린다. */
function anatomy(source, title) {
  const root = { name: "", children: [] }
  const stack = [root]
  const parts = new Set(source.match(/import \{([^}]+)\} from "\.\.\/index"/)?.[1].match(/\w+/g))
  for (let index = 0; index < source.length; index++) {
    const tag = /^<(\/?)([A-Z]\w*)/.exec(source.slice(index, index + 60))
    if (!tag) continue
    let depth = 0
    let end = index + tag[0].length
    for (; source[end] !== ">" || depth; end++) {
      if (source[end] === "{") depth++
      if (source[end] === "}") depth--
    }
    if (parts.has(tag[2])) {
      if (tag[1]) stack.pop()
      else {
        const node = { name: tag[2], children: [] }
        const siblings = stack.at(-1).children
        const same = siblings.find((sibling) => sibling.name === node.name)
        if (!same) siblings.push(node)
        if (source[end - 1] !== "/") stack.push(same ?? node)
      }
    }
    index = end
  }
  const find = (node) =>
    node.name.startsWith(title) ? node : node.children.map(find).find(Boolean)
  const top = find(root)
  if (!top?.children.length) return ""
  const draw = (node, indent) =>
    node.children.flatMap((child, index) => {
      const last = index === node.children.length - 1
      return [
        indent + (last ? "└── " : "├── ") + child.name,
        ...draw(child, indent + (last ? "    " : "│   ")),
      ]
    })
  return [top.name, ...draw(top, "")].join("\n")
}
const tableText = {
  data: "검색과 정렬에 사용할 전체 행 배열입니다.",
  columns:
    "TanStack 열 정의입니다. enableSorting과 enableGlobalFilter로 열별 동작을 제어하고 meta.align으로 정렬 위치를 지정합니다.",
  getRowId: "정렬이나 검색 후에도 유지되는 고유한 행 ID를 반환합니다.",
  selection:
    "선택한 ID를 키로 갖는 value와 상태 갱신 함수 onChange를 전달합니다. 생략하면 체크박스를 숨깁니다.",
  initialPageSize: "한 페이지에 처음 표시할 행 수입니다.",
  searchable: "전체 검색 입력창을 표시합니다.",
  emptyMessage: "원본 데이터가 비어 있을 때 표시할 문구입니다.",
  variant:
    "default는 외곽선과 헤더 배경을 표시하고 plain은 가로선만 남깁니다. grid는 세로선도 표시합니다.",
  size: "셀의 좌우 여백과 행의 최소 높이를 정합니다.",
  striped: "본문의 짝수 행에 옅은 배경을 표시합니다.",
}
const tableDescriptions = { Table: tableText, DataTable: tableText }
const composites = [
  "button",
  "group",
  "input",
  "email-input",
  "combobox",
  "rich-text-editor",
  "table",
  "data-table",
]
const catalog = Object.fromEntries(
  [...read("src/catalog.ts").matchAll(/\[\s*"(\w+)",\s*"([\w-]+)"/g)].map(([, title, id]) => [
    id,
    title,
  ]),
)
const placement = interfaces("src/components/shared/placement.ts").PlacementProps
const calendarOptions = interfaces("src/components/calendar/types.ts").CalendarOptions
const inherited = { Calendar: calendarOptions, DatePicker: calendarOptions }

const result = {}
for (const file of readdirSync("src/examples")) {
  const id = file.replace(".tsx", "")
  const folder = "src/components/" + id + "/"
  const rows = []
  const add = (part, name, type, description = "", initial = "") => {
    if (rows.some((row) => row[0] === part && row[1] === name)) return
    rows.push([part, name, types[type] ?? type, description, initial])
  }

  // 래퍼에서 더한 속성과 직접 만든 컴포넌트
  if (existsSync(folder + "types.ts")) {
    const source = read(folder + "types.ts")
    const implementation = existsSync(folder + id + ".tsx") ? read(folder + id + ".tsx") : ""
    for (const [name, props] of Object.entries(interfaces(folder + "types.ts"))) {
      const part = name.replace(/Props$/, "")
      if (!name.endsWith("Props") && name !== "ComboboxOption" && name !== "TreeItem") continue
      const initial = defaultsOf(implementation, part)
      for (const prop of [...props, ...(inherited[part] ?? [])]) {
        const key = prop.name.replace("?", "")
        add(
          part,
          prop.name,
          prop.type,
          prop.description || tableDescriptions[part]?.[key] || descriptions[key],
          initial[key] ?? JSON.stringify(defaults[part]?.[key]),
        )
      }
      if (new RegExp("interface " + name + "[^{]*PlacementProps").test(source))
        for (const { name: prop, type, description } of placement)
          add(
            part,
            prop,
            type,
            description,
            {
              side: '"bottom"',
              sideOffset: "8",
              align: /^(Menu|DatePicker)/.test(part) ? '"start"' : '"center"',
              collisionPadding: "8",
            }[prop.replace("?", "")],
          )
    }
  }
  const [doc, parts, extra] = base[id] ?? []
  for (const [source, map] of doc ? [[doc, parts], ...(extra ? [extra] : [])] : [])
    for (const [part, names] of Object.entries(map))
      for (const name of names)
        for (const prop of baseProps(source, name)) {
          const key = prop.name.replace("?", "")
          const initial = overridden[part]?.[key]
          if (initial === null) continue
          add(
            part,
            prop.name,
            prop.type,
            (translated.has(key) && descriptions[key]) || prop.description,
            initial ?? prop.initial,
          )
        }
  if (id === "date-picker") {
    add("DateField", "label", "string", descriptions.label)
    add(
      "DateField",
      "...options?",
      "Omit<DatePickerProps, 'mode' | 'children'>",
      "단일 날짜용입니다. DatePicker의 나머지 속성을 전달하며 fixedWeeks는 기본적으로 켜집니다.",
    )
  }
  if (!rows.length) throw Error("Missing API for " + id)
  for (const [part, name, , description] of rows)
    if (!description) console.warn("설명이 없는 속성: " + id + " " + part + "." + name)
  result[id] = {
    // 바깥 부품부터 표시한다.
    rows: Object.values(Object.groupBy(rows, (row) => row[0]))
      .toSorted((a, b) => (b[0][0] === catalog[id]) - (a[0][0] === catalog[id]))
      .flat(),
    tree: composites.includes(id) ? "" : anatomy(read("src/examples/" + file), catalog[id]),
  }
}
writeFileSync("src/api.generated.json", JSON.stringify(result))
