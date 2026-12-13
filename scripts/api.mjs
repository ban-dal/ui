import { readFileSync, readdirSync, writeFileSync } from "node:fs"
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
  orientation: "컨트롤을 가로 또는 세로로 연결합니다.",
  autoComplete: "브라우저에 자동 완성할 정보의 종류를 알립니다.",
  inputMode: "모바일에서 표시할 키보드 종류를 제안합니다.",
  maxLength: "입력 가능한 최대 길이입니다.",
  startAddon: "입력값 앞에 표시할 아이콘이나 단위입니다.",
  endAddon: "입력값 뒤에 표시할 아이콘이나 단위입니다.",
}
const defaults = {
  Table: { variant: "default", size: "regular", striped: false },
  DataTable: { variant: "default", size: "regular", striped: false, initialPageSize: 10, searchable: true, emptyMessage: "표시할 데이터가 없습니다." },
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
  Calendar: { fixedWeeks: true },
}
const result = {}
for (const file of readdirSync("src/examples")) {
  const id = file.replace(".tsx", "")
  const rows = []
  let tree = ""
  function add(part, name, type, description) {
    const key = name.replace(/[?"]/g, "")
    if (part === "Table" || part === "DataTable") {
      description = {
        data: "검색과 정렬에 사용할 전체 행 배열입니다.",
        columns: "TanStack 열 정의입니다. enableSorting과 enableGlobalFilter로 열별 동작을 제어하고 meta.align으로 정렬 위치를 지정합니다.",
        getRowId: "정렬이나 검색 후에도 유지되는 고유한 행 ID를 반환합니다.",
        selection: "선택한 ID를 키로 갖는 value와 상태 갱신 함수 onChange를 전달합니다. 생략하면 체크박스를 숨깁니다.",
        initialPageSize: "한 페이지에 처음 표시할 행 수입니다.",
        searchable: "전체 검색 입력창을 표시합니다.",
        emptyMessage: "원본 데이터가 비어 있을 때 표시할 문구입니다.",
        variant: "default는 외곽선과 헤더 배경을 표시하고 plain은 가로선만 남깁니다. grid는 세로선도 표시합니다.",
        size: "셀의 좌우 여백과 행의 최소 높이를 정합니다.",
        striped: "본문의 짝수 행에 옅은 배경을 표시합니다.",
      }[key]
    }
    if (part === "Select" && key === "onValueChange") {
      type = "(value: T | T[] | null, details: ChangeDetails<SelectValueChangeReason>) => void"
      description =
        "단일 선택은 T 또는 null, 다중 선택은 T[]를 받습니다. details.reason으로 변경 이유를 확인하고 details.cancel()로 변경을 취소할 수 있습니다."
    }
    if (part === "Select" && key === "value")
      description =
        "현재 선택값입니다. 단일 선택을 비우려면 null, 여러 값을 관리하려면 multiple과 배열을 사용하세요."
    if (part === "Select" && key === "defaultValue")
      description = "초기 선택값입니다. 폼을 초기화하면 이 값으로 돌아갑니다."
    if (
      rows.some(
        (row) => row[0] === part && row[1] === name && row[2] === type && row[3] === description,
      )
    )
      return
    rows.push([
      part,
      name.replaceAll('"', ""),
      types[type] ?? type,
      description || descriptions[key] || "",
      JSON.stringify(defaults[part]?.[key]) ?? "",
    ])
  }
  if (["button", "group", "input", "email-input", "combobox", "rich-text-editor", "table", "data-table"].includes(id)) {
    const source = read("src/components/" + id + "/types.ts")
    for (const [, part, body] of source.matchAll(
      /export interface (\w+)Props(?:<[^>]+>)?(?: extends [^{]+)?\s*\{([^}]+)\}/g,
    ))
      for (const [, prop, type] of body.matchAll(/^\s*([\w?"-]+):\s*(.+)$/gm))
        add(part, prop, type.trim().replace(/;$/, ""))
    if (id === "combobox") {
      add("ComboboxOption", "label", "string", "표시 및 초성 검색에 사용하는 이름입니다.")
      add("ComboboxOption", "value", "string", "선택하면 폼에 전달할 고유 값입니다.")
      add("ComboboxOption", "disabled?", "boolean", "선택할 수 없는 항목입니다.")
    }
  } else {
    const source = read("node_modules/@ui-sdk/react/docs/components/" + id + ".md")
    tree = source.match(/`{3}text\r?\n([^`]*├──[^`]*)`{3}/)?.[1].trim() ?? ""
    if (id === "date-picker") {
      add("DateField", "label", "string")
      add(
        "DateField",
        "...options?",
        "Omit<DatePickerProps, 'mode' | 'children'>",
        "단일 날짜용입니다. DatePicker의 나머지 속성을 전달하며 fixedWeeks는 기본적으로 켜집니다.",
      )
    }
    let part = ""
    for (const line of source.split("## API Reference").at(-1).split(/\r?\n/)) {
      if (line.startsWith("### ")) part = line.slice(4).trim()
      if (["State", "Controller", "Events", "Reasons", "Keyboard"].includes(part)) break
      const m = line.match(/^- `([^`]+)` \(`(.+?)`\):\s*(.*)$/)
      if (m && part) add(part, m[1], m[2], m[3].replaceAll("`", ""))
    }
  }
  if (!rows.length) throw Error("Missing API for " + id)
  result[id] = { rows, tree }
}
writeFileSync("src/api.generated.json", JSON.stringify(result))
