export const categoryNames = [
  "입력과 선택",
  "탐색과 구조",
  "오버레이",
  "피드백과 표시",
  "날짜와 편집",
] as const

export interface ComponentDoc {
  /** 주소와 src/examples의 파일 이름 */
  id: string
  title: string
  category: (typeof categoryNames)[number]
  /** 제목 아래와 목록에 표시할 한두 문장 */
  description: string
  usage: string
  /** 키보드와 접근성 안내 */
  access: string
  /** 키와 동작 */
  keys: [key: string, action: string][]
  /** 관련 컴포넌트의 id */
  related: string[]
  /** 추가 예제의 키와 이름. 파일은 src/docs/examples/<id>-<키>.tsx에 둔다. */
  examples: Record<string, string>
  /** 속성 표에 넣을 Base UI 문서와, 공개 부품에 대응하는 Base UI 부품 */
  base?: Record<string, Record<string, string>>
  /** false면 예제에서 읽은 구성 요소 그림을 표시하지 않는다. */
  anatomy?: false
}

/** 컴포넌트 문서의 정보. 사이드바와 이전·다음 링크, 패키지 문서가 이 순서를 따른다. */
export const components: ComponentDoc[] = [
  {
    id: "button",
    title: "Button",
    category: "입력과 선택",
    description:
      "저장이나 삭제처럼 사용자가 요청한 동작을 실행합니다. 비동기 작업이 끝날 때까지 중복 실행을 막습니다.",
    usage:
      "페이지를 이동할 때는 링크를 사용하세요. 저장 함수에서 Promise를 반환하면 대기 상태가 유지됩니다. 완료 결과는 output으로 알려 주세요.",
    access: "Enter 또는 Space로 실행합니다. 저장 중에도 포커스를 유지합니다.",
    keys: [["Enter / Space", "동작 실행"]],
    related: ["toggle", "toast"],
    examples: {
      variants: "강조 수준",
      sizes: "크기",
      icon: "아이콘과 텍스트",
    },
    anatomy: false,
  },
  {
    id: "input",
    title: "Input",
    category: "입력과 선택",
    description: "이름이나 검색어처럼 한 줄로 입력할 수 있는 텍스트를 받습니다.",
    usage:
      "고정 라벨을 두고 placeholder에는 입력 예시를 적으세요. 두 글자 미만의 이름으로 제출해 오류가 연결되는지 확인해 보세요.",
    access: "오류 문구를 aria-describedby로 연결하고 입력창으로 포커스를 돌려줍니다.",
    keys: [["Tab", "입력창으로 이동"]],
    related: ["field", "textarea", "email-input"],
    examples: {
      search: "검색어 지우기",
      readonly: "읽기 전용",
    },
    anatomy: false,
  },
  {
    id: "number-field",
    title: "NumberField",
    category: "입력과 선택",
    description: "인원이나 금액처럼 직접 입력하거나 한 단계씩 바꿀 수 있는 숫자를 받습니다.",
    usage:
      "값을 직접 입력할 수도 있고 조금씩 바꿀 수도 있을 때 사용합니다. 전화번호나 우편번호처럼 계산하지 않는 숫자에는 Input을 쓰세요. 통화나 단위는 format으로 표시합니다.",
    access:
      "↑와 ↓로 한 단계씩 바꿉니다. 허용 범위를 벗어난 값은 입력을 마칠 때 가까운 한계로 맞춥니다.",
    keys: [
      ["↑ / ↓", "한 단계 조절"],
      ["Shift + ↑ / ↓", "큰 단위 조절"],
      ["Home / End", "최솟값과 최댓값"],
    ],
    related: ["input", "slider"],
    examples: {
      price: "통화 표시",
    },
    base: {
      "number-field": {
        NumberField: "Root",
        NumberFieldScrubArea: "ScrubArea",
      },
    },
  },
  {
    id: "switch",
    title: "Switch",
    category: "입력과 선택",
    description: "변경 즉시 적용되는 설정에 사용합니다.",
    usage:
      "변경 즉시 반영할 수 있는 설정에 씁니다. 여러 설정을 한 번에 제출한다면 Checkbox가 적합합니다.",
    access: "Space로 전환합니다. 켜짐 여부와 관계없이 라벨을 유지합니다.",
    keys: [["Space", "설정 전환"]],
    related: ["checkbox", "toggle"],
    examples: {
      controlled: "알림 상태 표시",
    },
    base: {
      switch: {
        Switch: "Root",
      },
    },
  },
  {
    id: "select",
    title: "Select",
    category: "입력과 선택",
    description:
      "정해진 목록에서 값을 선택합니다. 검색어를 입력해 후보를 좁혀야 한다면 Combobox를 사용하세요.",
    usage:
      "SelectLabel로 질문을 표시하고 SelectTrigger 안에 SelectValue를 둡니다. SelectContent 안의 각 SelectItem에는 고유한 value를 지정하세요. 체크는 선택값을, 테두리는 탐색 중인 항목을 표시합니다.",
    access:
      "방향키로 이동하고 Enter로 확정합니다. 마감된 60분에는 포커스만 가고 선택되지 않습니다. Escape를 누르면 기존 선택을 유지합니다.",
    keys: [
      ["↑ / ↓", "항목 탐색"],
      ["Enter", "항목 확정"],
      ["Escape", "변경 없이 닫기"],
    ],
    related: ["combobox", "radio", "group"],
    examples: {
      basic: "안내 문구",
      form: "폼 제출",
      disabled: "비활성화",
      clear: "선택 지우기",
      search: "목록 안에서 검색",
      group: "입력창과 조합",
    },
    base: {
      select: {
        Select: "Root",
        SelectTrigger: "Trigger",
        SelectValue: "Value",
        SelectContent: "Popup",
        SelectItem: "Item",
        SelectFilterProvider: "FilterProvider",
        SelectInput: "Input",
      },
    },
  },
  {
    id: "listbox",
    title: "Listbox",
    category: "입력과 선택",
    description:
      "모든 선택지를 펼친 목록에서 하나 또는 여러 값을 고릅니다. 폼에 값을 제출한다면 Select나 Radio를 사용하세요.",
    usage:
      "선택지를 접지 않고 계속 보여 줄 때 사용합니다. 여러 값을 고르려면 multiple을 지정하세요. 값은 폼에 제출되지 않으므로 앱 상태로 관리합니다.",
    access:
      "방향키로 이동하고 Space로 선택합니다. 글자를 입력하면 그 글자로 시작하는 항목으로 이동합니다.",
    keys: [
      ["↑ / ↓", "항목 이동"],
      ["Space", "선택 또는 해제"],
      ["Home / End", "처음과 끝"],
    ],
    related: ["select", "radio", "checkbox"],
    examples: {
      many: "여러 요일 선택",
    },
    base: {
      listbox: {
        Listbox: "Root",
        ListboxList: "List",
        ListboxItem: "Item",
      },
    },
  },
  {
    id: "combobox",
    title: "Combobox",
    category: "입력과 선택",
    description: "긴 목록을 검색해 선택합니다. 초성 ㅅㅇ으로 서울을 찾아보세요.",
    usage:
      "options의 label은 검색과 표시에, value는 저장에 사용됩니다. ‘ㅅㅇ’으로 서울을 검색해 보세요. 결과가 없을 때의 안내도 지정하세요.",
    access: "목록을 연 뒤 방향키로 이동하고 Enter로 선택합니다.",
    keys: [
      ["↑ / ↓", "후보 탐색"],
      ["Enter", "선택"],
      ["Escape", "목록 닫기"],
    ],
    related: ["select", "email-input"],
    examples: {
      city: "코드 값 저장",
    },
    anatomy: false,
  },
  {
    id: "email-input",
    title: "EmailInput",
    category: "입력과 선택",
    description: "@ 뒤에 자주 쓰는 이메일 도메인을 제안합니다.",
    usage:
      "추천 목록에는 자주 쓰는 도메인을 먼저 넣으세요. 제안에 없는 주소도 입력할 수 있으므로 제출 시 주소 형식을 확인하세요.",
    access: "목록을 무시하고 직접 작성할 수도 있습니다.",
    keys: [
      ["↓", "도메인 탐색"],
      ["Enter", "제안 적용"],
    ],
    related: ["input", "combobox"],
    examples: {
      domains: "회사 도메인",
    },
    anatomy: false,
  },
  {
    id: "token-input",
    title: "TokenInput",
    category: "입력과 선택",
    description: "태그나 이메일처럼 여러 값을 한 입력창에 모읍니다.",
    usage:
      "정해진 목록이 없는 값을 여러 개 받을 때 사용합니다. validate로 형식을 확인하고 maxTokens로 개수를 제한하세요. name을 지정하면 같은 이름으로 값마다 하나씩 제출됩니다.",
    access: "Enter나 쉼표로 추가하고 빈 입력창에서 Backspace로 마지막 값을 지웁니다.",
    keys: [
      ["Enter / ,", "값 추가"],
      ["Backspace", "빈 입력창에서 마지막 값 삭제"],
      ["← / →", "추가한 값 사이 이동"],
    ],
    related: ["input", "combobox", "email-input"],
    examples: {
      emails: "이메일 여러 개",
    },
  },
  {
    id: "checkbox",
    title: "Checkbox",
    category: "입력과 선택",
    description: "독립적으로 선택할 수 있는 항목에 사용합니다.",
    usage:
      "각 항목을 독립적으로 선택하는 경우에 적합합니다. 약관 동의처럼 제출 전 검토할 값에 사용하세요.",
    access: "라벨을 클릭하거나 Space를 누르면 선택 상태가 바뀝니다.",
    keys: [["Space", "선택 또는 해제"]],
    related: ["radio", "switch"],
    examples: {
      consent: "동의 후 계속",
    },
    base: {
      checkbox: {
        Checkbox: "Root",
        CheckboxIndicator: "Indicator",
      },
      "checkbox-group": {
        CheckboxGroup: "CheckboxGroup",
      },
    },
  },
  {
    id: "radio",
    title: "Radio",
    category: "입력과 선택",
    description: "짧은 목록에서 한 항목을 선택합니다.",
    usage:
      "모든 선택지를 나란히 비교할 수 있을 때 사용합니다. RadioGroup에 질문을, Radio마다 서로 다른 값을 지정하세요.",
    access: "방향키로 선택을 옮깁니다. 그룹과 항목을 각각 명명합니다.",
    keys: [["↑ / ↓", "항목 이동 및 선택"]],
    related: ["select", "checkbox"],
    examples: {
      locked: "선택 제한",
    },
    base: {
      "radio-group": {
        RadioGroup: "RadioGroup",
        Radio: "Root",
      },
    },
  },
  {
    id: "slider",
    title: "Slider",
    category: "입력과 선택",
    description: "연속적인 숫자 범위에서 값을 조절합니다.",
    usage:
      "정밀한 숫자 입력보다 상대적인 크기가 중요할 때 사용합니다. min, max, step으로 조절 범위를 제한하세요.",
    access: "손잡이에 이름을 붙입니다. 방향키로 값을 조정합니다.",
    keys: [["← / →", "한 단계 조절"]],
    related: ["rating", "progress"],
    examples: {
      step: "10단위 조절",
    },
    base: {
      slider: {
        Slider: "Root",
        SliderValue: "Value",
        SliderThumb: "Thumb",
      },
    },
  },
  {
    id: "textarea",
    title: "Textarea",
    category: "입력과 선택",
    description: "여러 줄의 내용을 작성합니다.",
    usage:
      "긴 메모는 예상 분량에 맞춰 초기 행 수를 지정하세요. 입력 중 줄바꿈과 제출 동작을 구분하세요.",
    access: "입력 목적을 라벨에 표시합니다. Enter로 줄을 바꿉니다.",
    keys: [["Enter", "줄바꿈"]],
    related: ["input", "rich-text-editor"],
    examples: {
      grow: "자동 높이",
    },
  },
  {
    id: "group",
    title: "Group",
    category: "입력과 선택",
    description: "여러 컨트롤을 구분선 없이 하나의 테두리 안에 배치합니다.",
    usage:
      "국가 번호와 전화번호처럼 의미가 연결된 입력에 사용합니다. 그룹과 각 입력에 별도 이름을 지정하고 DOM 순서를 읽기 순서와 맞추세요.",
    access:
      "Select를 앞뒤로 바꿔 배치하거나 Button을 추가할 수 있습니다. Tab으로 요소 사이를 이동하세요. 세로로 묶으려면 orientation을 vertical로 지정합니다.",
    keys: [["Tab", "다음 컨트롤로 이동"]],
    related: ["select", "input"],
    examples: {
      vertical: "세로 배치",
    },
    anatomy: false,
  },
  {
    id: "password-input",
    title: "PasswordInput",
    category: "입력과 선택",
    description: "문자를 가려 입력하고 필요한 순간에만 표시합니다.",
    usage:
      "로그인에는 current-password, 새 비밀번호 등록에는 new-password를 지정하세요. 표시 전환 아이콘만으로 기능을 설명하지 마세요.",
    access: "표시 전환 버튼에 목적을 설명하는 이름을 지정합니다.",
    keys: [
      ["Tab", "표시 버튼으로 이동"],
      ["Space", "표시 전환"],
    ],
    related: ["otp-input", "input"],
    examples: {
      login: "기존 비밀번호",
    },
    base: {
      "password-field": {
        PasswordInput: "Root",
        PasswordInputControl: "Input",
        PasswordInputToggle: "Toggle",
        PasswordInputToggleIndicator: "ToggleIndicator",
      },
    },
  },
  {
    id: "otp-input",
    title: "OTPInput",
    category: "입력과 선택",
    description: "일회용 코드를 입력하거나 붙여넣습니다.",
    usage:
      "length와 슬롯 수를 일치시키세요. 재전송 안내는 코드 입력 밖에 두어 입력을 방해하지 않도록 합니다.",
    access: "시각적 슬롯은 여러 개여도 하나의 입력으로 조작합니다.",
    keys: [["Ctrl / ⌘ + V", "코드 붙여넣기"]],
    related: ["password-input", "field"],
    examples: {
      six: "6자리 코드",
    },
    base: {
      "otp-field": {
        OTPInput: "Root",
      },
    },
  },
  {
    id: "field",
    title: "Field",
    category: "입력과 선택",
    description: "입력 컨트롤의 이름과 도움말을 연결합니다.",
    usage:
      "FieldLabel, 입력, FieldDescription 순으로 배치하세요. 도움말은 입력 후에도 남겨 형식 조건을 다시 확인할 수 있게 합니다.",
    access: "라벨을 선택하면 연결된 입력창에 포커스가 갑니다.",
    keys: [["Tab", "필드 진입"]],
    related: ["input", "textarea"],
    examples: {
      memo: "여러 줄 도움말",
    },
    base: {
      field: {
        Field: "Root",
        FieldLabel: "Label",
        FieldControl: "Control",
        FieldError: "Error",
      },
    },
  },
  {
    id: "file-input",
    title: "FileInput",
    category: "입력과 선택",
    description: "파일을 끌어다 놓거나 선택해 첨부합니다. 형식, 크기, 개수를 제한할 수 있습니다.",
    usage:
      "받을 수 있는 형식과 크기를 미리 적고, 거부된 파일은 onReject에서 이유와 함께 알리세요. 브라우저의 제한은 우회할 수 있으므로 서버에서도 확인합니다. 업로드는 앱에서 처리합니다.",
    access:
      "파일 선택 버튼은 Enter와 Space로 엽니다. 첨부한 파일마다 이름이 붙은 삭제 버튼이 있습니다.",
    keys: [
      ["Enter / Space", "파일 선택 창 열기"],
      ["Tab", "첨부한 파일의 삭제 버튼으로 이동"],
    ],
    related: ["button", "field"],
    examples: {
      single: "사진 한 장",
    },
  },
  {
    id: "color-picker",
    title: "ColorPicker",
    category: "입력과 선택",
    description: "색 영역과 슬라이더로 색을 고르거나 HEX 코드를 직접 입력합니다.",
    usage:
      "자주 쓰는 색은 ColorPickerSwatchItem으로 먼저 보여 주세요. 값은 #rrggbb이며 투명도를 조절하면 #rrggbbaa로 전달됩니다.",
    access: "색 영역에서는 방향키로 채도와 명도를, 슬라이더에서는 색상을 조절합니다.",
    keys: [
      ["방향키", "채도와 명도 조절"],
      ["← / →", "색상과 투명도 조절"],
    ],
    related: ["popover", "input"],
    examples: {
      alpha: "투명도와 팝오버",
    },
  },
  {
    id: "rating",
    title: "Rating",
    category: "입력과 선택",
    description: "별점으로 만족도를 입력합니다.",
    usage:
      "점수의 의미와 최대점을 함께 설명하세요. 이미 제출된 평점을 보여 줄 때는 읽기 전용으로 설정합니다.",
    access: "방향키로 점수를 조절합니다.",
    keys: [["← / →", "점수 조정"]],
    related: ["slider", "radio"],
    examples: {
      review: "제출한 평점",
    },
  },
  {
    id: "toggle",
    title: "Toggle",
    category: "입력과 선택",
    description: "눌림 상태를 유지하는 버튼입니다.",
    usage:
      "즐겨찾기처럼 다시 눌러 해제하는 동작에 사용합니다. 상태가 달라져도 접근 가능한 이름은 유지하세요.",
    access: "Space로 전환합니다. 상태는 aria-pressed로 전달합니다.",
    keys: [["Space", "눌림 전환"]],
    related: ["button", "switch"],
    examples: {
      active: "초기 선택",
    },
    base: {
      toggle: {
        Toggle: "Toggle",
      },
      "toggle-group": {
        ToggleGroup: "ToggleGroup",
      },
    },
  },
  {
    id: "segmented-control",
    title: "SegmentedControl",
    category: "입력과 선택",
    description: "서로 배타적인 보기 옵션을 전환합니다.",
    usage:
      "일·주·월처럼 같은 데이터의 표시 기준을 전환합니다. 구분된 콘텐츠 패널을 전환한다면 Tabs를 사용하세요.",
    access: "방향키로 활성 항목을 옮깁니다.",
    keys: [["← / →", "다음 보기 선택"]],
    related: ["tabs", "radio"],
    examples: {
      layout: "목록과 격자",
    },
    base: {
      "radio-group": {
        SegmentedControl: "RadioGroup",
        SegmentedControlItem: "Root",
      },
    },
  },
  {
    id: "tabs",
    title: "Tabs",
    category: "탐색과 구조",
    description: "같은 공간에 하나씩 표시할 패널을 구성합니다.",
    usage:
      "TabsTab과 TabsPanel의 value를 일치시키세요. 로드에 시간이 걸리는 패널은 수동 활성화를 고려하세요.",
    access: "좌우 방향키로 탭을 이동하고 Tab으로 패널에 진입합니다.",
    keys: [
      ["← / →", "탭 이동"],
      ["Tab", "패널로 이동"],
    ],
    related: ["segmented-control", "accordion"],
    examples: {
      manual: "수동 활성화",
    },
    base: {
      tabs: {
        Tabs: "Root",
        TabsList: "List",
        TabsTab: "Tab",
        TabsPanel: "Panel",
      },
    },
  },
  {
    id: "accordion",
    title: "Accordion",
    category: "탐색과 구조",
    description: "여러 설명을 접고 펼칠 수 있습니다.",
    usage:
      "질문을 제목으로 두고 답을 패널에 넣으세요. 답을 비교해야 할 때 multiple로 동시에 열 수 있게 합니다.",
    access: "각 제목은 Enter와 Space로 조작할 수 있습니다.",
    keys: [["Enter / Space", "패널 열기 또는 닫기"]],
    related: ["collapsible", "tabs"],
    examples: {
      many: "여러 답변 펼치기",
    },
    base: {
      accordion: {
        Accordion: "Root",
        AccordionItem: "Item",
        AccordionTrigger: "Trigger",
        AccordionPanel: "Panel",
      },
    },
  },
  {
    id: "collapsible",
    title: "Collapsible",
    category: "탐색과 구조",
    description: "보조 정보를 필요할 때 펼칩니다.",
    usage:
      "핵심 정보는 항상 남겨 두고 부가 정보만 접으세요. 트리거는 접힌 상태에서도 내용을 예측할 수 있게 작성합니다.",
    access: "버튼에 열린 상태가 전달됩니다.",
    keys: [["Enter / Space", "상세 정보 전환"]],
    related: ["accordion", "popover"],
    examples: {
      open: "처음부터 펼치기",
    },
    base: {
      collapsible: {
        Collapsible: "Root",
        CollapsibleTrigger: "Trigger",
        CollapsiblePanel: "Panel",
      },
    },
  },
  {
    id: "menu",
    title: "Menu",
    category: "탐색과 구조",
    description: "버튼에서 관련 작업 목록을 엽니다.",
    usage:
      "복제나 보관처럼 즉시 실행하는 동작을 묶습니다. 실행할 동작은 각 항목의 onClick에 지정하세요. 항목이 많으면 MenuFilterProvider로 검색을 더합니다.",
    access: "목록에서 방향키로 이동하고 Escape로 돌아갑니다.",
    keys: [
      ["↑ / ↓", "작업 탐색"],
      ["Enter", "실행"],
      ["Escape", "닫기"],
    ],
    related: ["select", "popover"],
    examples: {
      locked: "권한별 작업",
      search: "이름으로 찾기",
    },
    base: {
      menu: {
        Menu: "Root",
        MenuTrigger: "Trigger",
        MenuContent: "Popup",
        MenuItem: "Item",
        MenuCheckboxItem: "CheckboxItem",
        MenuRadioGroup: "RadioGroup",
        MenuRadioItem: "RadioItem",
        MenuFilterProvider: "FilterProvider",
        MenuInput: "Input",
      },
    },
  },
  {
    id: "command",
    title: "Command",
    category: "탐색과 구조",
    description: "이름으로 명령을 찾아 바로 실행합니다. 초성으로도 검색할 수 있습니다.",
    usage:
      "화면 곳곳에 흩어진 동작을 검색으로 모읍니다. 단축키로 여는 팔레트라면 Dialog 안에 넣으세요. 항목의 동작은 onClick에 지정합니다.",
    access: "입력창에 포커스를 둔 채 방향키로 이동하고 Enter로 실행합니다.",
    keys: [
      ["↑ / ↓", "명령 탐색"],
      ["Enter", "실행"],
    ],
    related: ["menu", "combobox", "dialog"],
    examples: {
      palette: "대화상자에서 열기",
    },
    base: {
      autocomplete: {
        CommandInput: "Input",
        CommandItem: "Item",
      },
    },
  },
  {
    id: "pagination",
    title: "Pagination",
    category: "탐색과 구조",
    description: "긴 목록을 여러 쪽으로 나눠 이동합니다.",
    usage:
      "쪽 번호가 바뀌면 목록의 시작 위치로 이동하게 하세요. 한 화면에 여러 개를 둔다면 aria-label로 구분합니다.",
    access: "Tab으로 쪽 번호 사이를 이동합니다. 현재 쪽은 aria-current로 전달합니다.",
    keys: [
      ["Tab", "쪽 버튼 사이 이동"],
      ["Enter / Space", "선택한 쪽으로 이동"],
    ],
    related: ["data-table", "table"],
    examples: {
      compact: "좁은 공간",
    },
  },
  {
    id: "tree",
    title: "Tree",
    category: "탐색과 구조",
    description: "폴더나 조직처럼 단계가 있는 항목을 펼치며 탐색합니다.",
    usage:
      "items에 고유한 id와 label을 지정하고 하위 항목은 children에 넣습니다. 한 단계뿐인 목록에는 Listbox가 더 간단합니다.",
    access: "↑와 ↓로 이동하고 →로 펼치거나 ←로 접습니다. Enter로 선택합니다.",
    keys: [
      ["↑ / ↓", "항목 이동"],
      ["→ / ←", "펼치기와 접기"],
      ["Enter / Space", "선택"],
    ],
    related: ["listbox", "accordion"],
    examples: {
      many: "여러 팀 선택",
    },
  },
  {
    id: "resizable",
    title: "Resizable",
    category: "탐색과 구조",
    description: "나란히 놓인 두 영역의 크기를 사용자가 조절합니다.",
    usage:
      "Resizable 바로 아래에 영역과 구분선을 번갈아 두세요. 크기는 퍼센트이며 minSize로 내용이 읽히는 최소 크기를 지킵니다.",
    access:
      "구분선에 포커스를 두고 방향키로 조절합니다. Enter를 누르면 접을 수 있는 영역을 접거나 펼칩니다.",
    keys: [
      ["방향키", "크기 조절"],
      ["Home / End", "최소와 최대 크기"],
      ["Enter", "영역 접기"],
    ],
    related: ["drawer", "tabs"],
    examples: {
      vertical: "위아래로 나누기",
    },
  },
  {
    id: "popover",
    title: "Popover",
    category: "오버레이",
    description: "현재 작업 옆에서 짧은 정보를 확인합니다.",
    usage:
      "트리거와 가까운 곳에서 짧은 부가 정보를 제공합니다. 내용을 읽고 직접 닫을 수 있는 버튼을 두세요.",
    access: "Escape로 닫으면 트리거로 포커스가 돌아갑니다.",
    keys: [["Escape", "닫고 트리거로 복귀"]],
    related: ["tooltip", "dialog"],
    examples: {
      side: "열리는 방향",
    },
    base: {
      popover: {
        Popover: "Root",
        PopoverTrigger: "Trigger",
        PopoverContent: "Popup",
      },
    },
  },
  {
    id: "tooltip",
    title: "Tooltip",
    category: "오버레이",
    description: "아이콘 버튼의 짧은 설명을 제공합니다.",
    usage:
      "아이콘 버튼 자체에도 이름을 지정하세요. 링크나 입력창이 필요한 설명은 Popover에 담으세요.",
    access:
      "첫 아이콘에 마우스를 잠시 올린 뒤 옆으로 움직여 보세요. 다음 설명은 바로 표시됩니다. Tab으로 이동하고 Escape로 닫을 수도 있습니다.",
    keys: [
      ["Tab", "버튼 설명 표시"],
      ["Escape", "설명 닫기"],
    ],
    related: ["popover", "button"],
    examples: {
      bottom: "아래쪽 표시",
    },
    base: {
      tooltip: {
        TooltipProvider: "Provider",
        Tooltip: "Root",
        TooltipTrigger: "Trigger",
        TooltipContent: "Popup",
      },
    },
  },
  {
    id: "dialog",
    title: "Dialog",
    category: "오버레이",
    description: "집중이 필요한 작업을 별도 창에서 진행합니다.",
    usage:
      "DialogTitle로 작업을 명명하고 설명과 닫기 동작을 제공합니다. 입력을 제출한 뒤 완료된 경우에만 닫으면 내용을 보존할 수 있습니다.",
    access: "제목과 설명을 연결하고 닫은 뒤 트리거에 포커스를 복원합니다.",
    keys: [
      ["Tab / Shift + Tab", "창 안에서 이동"],
      ["Escape", "닫기"],
    ],
    related: ["alert-dialog", "drawer"],
    examples: {
      form: "이름 변경",
    },
    base: {
      dialog: {
        Dialog: "Root",
        DialogTrigger: "Trigger",
        DialogContent: "Popup",
      },
    },
  },
  {
    id: "alert-dialog",
    title: "AlertDialog",
    category: "오버레이",
    description: "중요한 결정을 진행하기 전에 확인합니다.",
    usage:
      "대상과 결과를 제목과 설명에 명시합니다. 취소와 확정의 문구를 구분하고 안전하게 돌아갈 수 있는 동작을 먼저 두세요.",
    access: "제목과 설명을 연결하고 닫은 뒤 트리거에 포커스를 복원합니다.",
    keys: [
      ["Tab", "선택지 이동"],
      ["Enter", "현재 동작 실행"],
    ],
    related: ["dialog", "toast"],
    examples: {
      remove: "삭제 확인",
    },
    base: {
      "alert-dialog": {
        AlertDialog: "Root",
        AlertDialogTrigger: "Trigger",
        AlertDialogContent: "Popup",
      },
    },
  },
  {
    id: "drawer",
    title: "Drawer",
    category: "오버레이",
    description: "화면 가장자리에서 보조 정보를 엽니다.",
    usage:
      "필터나 상세 정보처럼 맥락을 유지하며 볼 내용을 넣으세요. 작은 화면에서도 제목과 닫기 버튼을 찾을 수 있어야 합니다.",
    access: "제목과 설명을 연결하고 닫은 뒤 트리거에 포커스를 복원합니다.",
    keys: [["Escape", "닫기"]],
    related: ["dialog", "popover"],
    examples: {
      filters: "필터 설정",
    },
    base: {
      drawer: {
        Drawer: "Root",
        DrawerTrigger: "Trigger",
        DrawerContent: "Popup",
      },
    },
  },
  {
    id: "table",
    title: "Table",
    category: "피드백과 표시",
    description: "주문 내역처럼 열을 기준으로 여러 항목을 비교할 때 사용합니다.",
    usage:
      '표에 caption이나 aria-label로 이름을 붙이고 th의 scope로 열과 행을 구분하세요. 표준 table 속성과 ref는 표에 전달됩니다. 정렬과 선택 상태는 앱에서 관리하고 선택한 tr에 data-selected="true"를 지정하세요.',
    access:
      "결제 금액을 눌러 정렬하고 주문을 선택하세요. 스타일과 행 크기를 독립적으로 변경할 수 있습니다.",
    keys: [
      ["← / →", "넘치는 표 가로 스크롤"],
      ["Tab", "표 안의 컨트롤로 이동"],
      ["Space", "주문 선택 또는 해제"],
    ],
    related: ["data-table", "checkbox", "button"],
    examples: {},
    anatomy: false,
  },
  {
    id: "data-table",
    title: "DataTable",
    category: "피드백과 표시",
    description: "TanStack Table로 데이터를 검색하고 정렬하거나 페이지별로 행을 선택합니다.",
    usage:
      "전체 데이터를 전달하면 브라우저에서 검색, 정렬, 페이지 나누기를 처리합니다. data와 columns는 내용이 바뀔 때만 새로 만들고 getRowId에는 고유한 문자열 키를 반환하세요. selection에 value와 onChange를 함께 전달하면 페이지를 이동해도 선택이 유지됩니다.",
    access:
      "고객명으로 검색하거나 결제 금액을 눌러 정렬하세요. 헤더 체크박스는 현재 페이지의 주문만 선택합니다.",
    keys: [
      ["Tab", "검색창과 표, 페이지 버튼 사이 이동"],
      ["Enter", "열 정렬 또는 페이지 이동"],
      ["Space", "행 선택과 해제"],
      ["← / →", "표 가로 스크롤"],
    ],
    related: ["table", "input", "checkbox"],
    examples: {},
    anatomy: false,
  },
  {
    id: "progress",
    title: "Progress",
    category: "피드백과 표시",
    description: "진행 중인 작업의 완료 비율을 표시합니다.",
    usage:
      "min과 max를 작업 단위에 맞추고 ProgressLabel로 작업명을 연결하세요. 완료 후에는 결과를 별도로 알립니다.",
    access: "작업 이름과 현재 값을 함께 제공합니다.",
    keys: [],
    related: ["toast", "slider"],
    examples: {
      steps: "단계별 진행",
    },
    base: {
      progress: {
        Progress: "Root",
        ProgressValue: "Value",
      },
    },
  },
  {
    id: "avatar",
    title: "Avatar",
    category: "피드백과 표시",
    description: "사용자 이미지나 대체 이니셜을 표시합니다.",
    usage:
      "이름을 전달하는 이미지에는 식별 가능한 이름을 붙이세요. 옆에 같은 이름이 있다면 중복 낭독을 피하세요.",
    access: "이미지의 의미를 설명하는 접근 가능한 이름을 지정합니다.",
    keys: [],
    related: ["tooltip", "popover"],
    examples: {
      people: "참여자 목록",
    },
    base: {
      avatar: {
        AvatarImage: "Image",
        AvatarFallback: "Fallback",
      },
    },
  },
  {
    id: "toast",
    title: "Toast",
    category: "피드백과 표시",
    description: "포커스를 빼앗지 않고 결과를 잠시 알립니다.",
    usage:
      "화면에 알림 영역을 한 번 두고 같은 toastManager로 결과를 전달하세요. 반복 동작으로 여러 알림이 생길 수 있으므로 개별 닫기를 제공하세요.",
    access: "중요한 오류는 사라지는 알림 외에 해당 필드에도 표시합니다.",
    keys: [["Tab", "닫기 버튼으로 이동"]],
    related: ["alert-dialog", "progress"],
    examples: {
      undo: "보관 취소",
    },
  },
  {
    id: "timeline",
    title: "Timeline",
    category: "피드백과 표시",
    description: "배송이나 문서 활동처럼 시간 순서가 있는 기록을 표시합니다.",
    usage:
      "status로 끝난 일, 진행 중인 일, 예정된 일을 구분하세요. 마커의 색만으로 의미를 전달하지 말고 제목이나 시각에 함께 적습니다.",
    access: "순서가 있는 목록으로 읽히며 현재 단계는 aria-current로 전달합니다.",
    keys: [],
    related: ["progress", "table"],
    examples: {
      activity: "활동 기록",
    },
  },
  {
    id: "carousel",
    title: "Carousel",
    category: "피드백과 표시",
    description: "한정된 공간에서 비슷한 항목을 한 장씩 넘겨 봅니다.",
    usage:
      "모든 항목을 한눈에 비교해야 한다면 목록이나 표를 쓰세요. 슬라이드 수가 적을 때 적합하며 자동으로 넘어가지 않습니다.",
    access: "슬라이드 영역에서 ←와 →로 넘깁니다. 이전과 다음 버튼도 제공합니다.",
    keys: [["← / →", "이전 또는 다음 슬라이드"]],
    related: ["tabs", "pagination"],
    examples: {},
  },
  {
    id: "time-input",
    title: "TimeInput",
    category: "날짜와 편집",
    description: "시간을 시와 분 단위로 입력합니다.",
    usage:
      "시간만 필요할 때 사용하세요. 예약 가능 시각을 제한할 때는 min과 max를 지정하고 허용 범위를 문구로 알립니다.",
    access: "좌우 방향키로 구간을 옮기고 위아래로 값을 바꿉니다.",
    keys: [
      ["← / →", "구간 이동"],
      ["↑ / ↓", "시간 조정"],
    ],
    related: ["date-input", "date-picker"],
    examples: {
      hours: "업무 시간",
    },
  },
  {
    id: "date-input",
    title: "DateInput",
    category: "날짜와 편집",
    description: "날짜를 연, 월, 일 단위로 편집합니다.",
    usage:
      "생년월일처럼 값을 알고 있는 경우에 적합합니다. 저장값과 화면에 표시되는 날짜 형식을 구분하세요.",
    access: "화살표로 구간을 이동하거나 값을 조절합니다.",
    keys: [
      ["← / →", "구간 이동"],
      ["↑ / ↓", "날짜 조정"],
    ],
    related: ["date-picker", "time-input"],
    examples: {
      locale: "표시 언어",
    },
  },
  {
    id: "calendar",
    title: "Calendar",
    category: "날짜와 편집",
    description: "연월을 누르면 연도와 월을 바로 바꿀 수 있습니다. 매달 6주를 표시합니다.",
    usage:
      "날짜를 항상 보여 줄 공간이 있을 때 사용합니다. 기본 패널은 6주를 유지하며 연월 제목에서 먼 날짜로 이동할 수 있습니다.",
    access: "방향키로 날짜를 이동하고 Enter로 선택합니다.",
    keys: [
      ["방향키", "날짜 이동"],
      ["Enter", "날짜 선택"],
      ["Escape", "연월 변경 종료"],
    ],
    related: ["date-picker", "date-input"],
    examples: {
      range: "기간 선택",
    },
  },
  {
    id: "date-picker",
    title: "DatePicker",
    category: "날짜와 편집",
    description:
      'DateField는 DatePicker와 달력 부품을 묶은 단일 날짜 입력입니다. 범위는 DatePicker에 mode="range"를 사용합니다.',
    usage:
      "한 날짜는 DateField에 label을 지정하면 입력창과 달력이 연결됩니다. 기간은 DatePicker의 range 모드로 시작일과 종료일을 함께 관리하세요.",
    access: "날짜를 직접 입력하거나 달력에서 선택합니다. Escape로 달력을 닫습니다.",
    keys: [
      ["↑ / ↓", "입력 구간 조절"],
      ["Enter", "날짜 선택"],
      ["Escape", "달력 닫기"],
    ],
    related: ["calendar", "date-input", "time-input"],
    examples: {
      limit: "예약 가능일",
      range: "시작일과 종료일",
      locale: "영문 날짜",
    },
  },
  {
    id: "rich-text-editor",
    title: "RichTextEditor",
    category: "날짜와 편집",
    description:
      "서식과 목록을 포함하는 문서를 작성합니다. Tiptap JSON으로 초기화하고 변경된 문서를 전달받습니다.",
    usage:
      "defaultValue에 Tiptap 문서 객체를 전달하세요. onValueChange로 받은 JSON을 저장하고 다시 열 때 초기값으로 사용합니다. 읽기 전용 화면에는 readOnly를 지정하세요.",
    access:
      "Tab으로 도구 모음에 들어간 후 좌우 방향키로 이동합니다. 편집기에서 Ctrl 또는 ⌘와 B를 누르면 굵게 표시됩니다.",
    keys: [
      ["← / →", "도구 모음 탐색"],
      ["Ctrl / ⌘ + B", "굵게 전환"],
    ],
    related: ["textarea", "field"],
    examples: {
      json: "JSON 저장과 복원",
      readonly: "읽기 전용",
    },
    anatomy: false,
  },
]
