import { catalog } from "../catalog.ts"

export const categories: Record<string, string[]> = {
  "입력과 선택":
    "button input number-field switch select listbox combobox email-input token-input checkbox radio slider textarea group password-input otp-input field file-input color-picker rating toggle segmented-control".split(
      " ",
    ),
  "탐색과 구조": [
    "tabs",
    "accordion",
    "collapsible",
    "menu",
    "command",
    "pagination",
    "tree",
    "resizable",
  ],
  오버레이: ["popover", "tooltip", "dialog", "alert-dialog", "drawer"],
  "피드백과 표시": ["table", "data-table", "progress", "avatar", "toast", "timeline", "carousel"],
  "날짜와 편집": ["time-input", "date-input", "calendar", "date-picker", "rich-text-editor"],
}
export const byId = Object.fromEntries(catalog.map((row) => [row[1], row]))
export const categoryOf = (id: string) =>
  Object.keys(categories).find((k) => categories[k].includes(id))

type Entry = [usage: string, related: string, keys: string, examples: Record<string, string>]
export const content: Record<string, Entry> = {
  table: [
    '표에 caption이나 aria-label로 이름을 붙이고 th의 scope로 열과 행을 구분하세요. 표준 table 속성과 ref는 표에 전달됩니다. 정렬과 선택 상태는 앱에서 관리하고 선택한 tr에 data-selected="true"를 지정하세요.',
    "data-table checkbox button",
    "← / →|넘치는 표 가로 스크롤;Tab|표 안의 컨트롤로 이동;Space|주문 선택 또는 해제",
    {},
  ],
  "data-table": [
    "전체 데이터를 전달하면 브라우저에서 검색, 정렬, 페이지 나누기를 처리합니다. data와 columns는 내용이 바뀔 때만 새로 만들고 getRowId에는 고유한 문자열 키를 반환하세요. selection에 value와 onChange를 함께 전달하면 페이지를 이동해도 선택이 유지됩니다.",
    "table input checkbox",
    "Tab|검색창과 표, 페이지 버튼 사이 이동;Enter|열 정렬 또는 페이지 이동;Space|행 선택과 해제;← / →|표 가로 스크롤",
    {},
  ],
  button: [
    "페이지를 이동할 때는 링크를 사용하세요. 저장 함수에서 Promise를 반환하면 대기 상태가 유지됩니다. 완료 결과는 output으로 알려 주세요.",
    "toggle toast",
    "Enter / Space|동작 실행",
    { variants: "강조 수준", sizes: "크기", icon: "아이콘과 텍스트" },
  ],
  input: [
    "고정 라벨을 두고 placeholder에는 입력 예시를 적으세요. 두 글자 미만의 이름으로 제출해 오류가 연결되는지 확인해 보세요.",
    "field textarea email-input",
    "Tab|입력창으로 이동",
    { search: "검색어 지우기", readonly: "읽기 전용" },
  ],
  switch: [
    "변경 즉시 반영할 수 있는 설정에 씁니다. 여러 설정을 한 번에 제출한다면 Checkbox가 적합합니다.",
    "checkbox toggle",
    "Space|설정 전환",
    { controlled: "알림 상태 표시" },
  ],
  select: [
    "SelectLabel로 질문을 표시하고 SelectTrigger 안에 SelectValue를 둡니다. SelectContent 안의 각 SelectItem에는 고유한 value를 지정하세요. 체크는 선택값을, 테두리는 탐색 중인 항목을 표시합니다.",
    "combobox radio group",
    "↑ / ↓|항목 탐색;Enter|항목 확정;Escape|변경 없이 닫기",
    {
      basic: "안내 문구",
      form: "폼 제출",
      disabled: "비활성화",
      clear: "선택 지우기",
      search: "목록 안에서 검색",
      group: "입력창과 조합",
    },
  ],
  combobox: [
    "options의 label은 검색과 표시에, value는 저장에 사용됩니다. ‘ㅅㅇ’으로 서울을 검색해 보세요. 결과가 없을 때의 안내도 지정하세요.",
    "select email-input",
    "↑ / ↓|후보 탐색;Enter|선택;Escape|목록 닫기",
    { city: "코드 값 저장" },
  ],
  "email-input": [
    "추천 목록에는 자주 쓰는 도메인을 먼저 넣으세요. 제안에 없는 주소도 입력할 수 있으므로 제출 시 주소 형식을 확인하세요.",
    "input combobox",
    "↓|도메인 탐색;Enter|제안 적용",
    { domains: "회사 도메인" },
  ],
  checkbox: [
    "각 항목을 독립적으로 선택하는 경우에 적합합니다. 약관 동의처럼 제출 전 검토할 값에 사용하세요.",
    "radio switch",
    "Space|선택 또는 해제",
    { consent: "동의 후 계속" },
  ],
  radio: [
    "모든 선택지를 나란히 비교할 수 있을 때 사용합니다. RadioGroup에 질문을, Radio마다 서로 다른 값을 지정하세요.",
    "select checkbox",
    "↑ / ↓|항목 이동 및 선택",
    { locked: "선택 제한" },
  ],
  slider: [
    "정밀한 숫자 입력보다 상대적인 크기가 중요할 때 사용합니다. min, max, step으로 조절 범위를 제한하세요.",
    "rating progress",
    "← / →|한 단계 조절",
    { step: "10단위 조절" },
  ],
  textarea: [
    "긴 메모는 예상 분량에 맞춰 초기 행 수를 지정하세요. 입력 중 줄바꿈과 제출 동작을 구분하세요.",
    "input rich-text-editor",
    "Enter|줄바꿈",
    { grow: "자동 높이" },
  ],
  group: [
    "국가 번호와 전화번호처럼 의미가 연결된 입력에 사용합니다. 그룹과 각 입력에 별도 이름을 지정하고 DOM 순서를 읽기 순서와 맞추세요.",
    "select input",
    "Tab|다음 컨트롤로 이동",
    { vertical: "세로 배치" },
  ],
  "password-input": [
    "로그인에는 current-password, 새 비밀번호 등록에는 new-password를 지정하세요. 표시 전환 아이콘만으로 기능을 설명하지 마세요.",
    "otp-input input",
    "Tab|표시 버튼으로 이동;Space|표시 전환",
    { login: "기존 비밀번호" },
  ],
  "otp-input": [
    "length와 슬롯 수를 일치시키세요. 재전송 안내는 코드 입력 밖에 두어 입력을 방해하지 않도록 합니다.",
    "password-input field",
    "Ctrl / ⌘ + V|코드 붙여넣기",
    { six: "6자리 코드" },
  ],
  field: [
    "FieldLabel, 입력, FieldDescription 순으로 배치하세요. 도움말은 입력 후에도 남겨 형식 조건을 다시 확인할 수 있게 합니다.",
    "input textarea",
    "Tab|필드 진입",
    { memo: "여러 줄 도움말" },
  ],
  rating: [
    "점수의 의미와 최대점을 함께 설명하세요. 이미 제출된 평점을 보여 줄 때는 읽기 전용으로 설정합니다.",
    "slider radio",
    "← / →|점수 조정",
    { review: "제출한 평점" },
  ],
  toggle: [
    "즐겨찾기처럼 다시 눌러 해제하는 동작에 사용합니다. 상태가 달라져도 접근 가능한 이름은 유지하세요.",
    "button switch",
    "Space|눌림 전환",
    { active: "초기 선택" },
  ],
  "segmented-control": [
    "일·주·월처럼 같은 데이터의 표시 기준을 전환합니다. 구분된 콘텐츠 패널을 전환한다면 Tabs를 사용하세요.",
    "tabs radio",
    "← / →|다음 보기 선택",
    { layout: "목록과 격자" },
  ],
  tabs: [
    "TabsTab과 TabsPanel의 value를 일치시키세요. 로드에 시간이 걸리는 패널은 수동 활성화를 고려하세요.",
    "segmented-control accordion",
    "← / →|탭 이동;Tab|패널로 이동",
    { manual: "수동 활성화" },
  ],
  accordion: [
    "질문을 제목으로 두고 답을 패널에 넣으세요. 답을 비교해야 할 때 multiple로 동시에 열 수 있게 합니다.",
    "collapsible tabs",
    "Enter / Space|패널 열기 또는 닫기",
    { many: "여러 답변 펼치기" },
  ],
  collapsible: [
    "핵심 정보는 항상 남겨 두고 부가 정보만 접으세요. 트리거는 접힌 상태에서도 내용을 예측할 수 있게 작성합니다.",
    "accordion popover",
    "Enter / Space|상세 정보 전환",
    { open: "처음부터 펼치기" },
  ],
  menu: [
    "복제나 보관처럼 즉시 실행하는 동작을 묶습니다. 실행할 동작은 각 항목의 onClick에 지정하세요. 항목이 많으면 MenuFilterProvider로 검색을 더합니다.",
    "select popover",
    "↑ / ↓|작업 탐색;Enter|실행;Escape|닫기",
    { locked: "권한별 작업", search: "이름으로 찾기" },
  ],
  popover: [
    "트리거와 가까운 곳에서 짧은 부가 정보를 제공합니다. 내용을 읽고 직접 닫을 수 있는 버튼을 두세요.",
    "tooltip dialog",
    "Escape|닫고 트리거로 복귀",
    { side: "열리는 방향" },
  ],
  tooltip: [
    "아이콘 버튼 자체에도 이름을 지정하세요. 링크나 입력창이 필요한 설명은 Popover에 담으세요.",
    "popover button",
    "Tab|버튼 설명 표시;Escape|설명 닫기",
    { bottom: "아래쪽 표시" },
  ],
  dialog: [
    "DialogTitle로 작업을 명명하고 설명과 닫기 동작을 제공합니다. 입력을 제출한 뒤 완료된 경우에만 닫으면 내용을 보존할 수 있습니다.",
    "alert-dialog drawer",
    "Tab / Shift + Tab|창 안에서 이동;Escape|닫기",
    { form: "이름 변경" },
  ],
  "alert-dialog": [
    "대상과 결과를 제목과 설명에 명시합니다. 취소와 확정의 문구를 구분하고 안전하게 돌아갈 수 있는 동작을 먼저 두세요.",
    "dialog toast",
    "Tab|선택지 이동;Enter|현재 동작 실행",
    { remove: "삭제 확인" },
  ],
  drawer: [
    "필터나 상세 정보처럼 맥락을 유지하며 볼 내용을 넣으세요. 작은 화면에서도 제목과 닫기 버튼을 찾을 수 있어야 합니다.",
    "dialog popover",
    "Escape|닫기",
    { filters: "필터 설정" },
  ],
  progress: [
    "min과 max를 작업 단위에 맞추고 ProgressLabel로 작업명을 연결하세요. 완료 후에는 결과를 별도로 알립니다.",
    "toast slider",
    "",
    { steps: "단계별 진행" },
  ],
  avatar: [
    "이름을 전달하는 이미지에는 식별 가능한 이름을 붙이세요. 옆에 같은 이름이 있다면 중복 낭독을 피하세요.",
    "tooltip popover",
    "",
    { people: "참여자 목록" },
  ],
  toast: [
    "화면에 알림 영역을 한 번 두고 같은 toastManager로 결과를 전달하세요. 반복 동작으로 여러 알림이 생길 수 있으므로 개별 닫기를 제공하세요.",
    "alert-dialog progress",
    "Tab|닫기 버튼으로 이동",
    { undo: "보관 취소" },
  ],
  "time-input": [
    "시간만 필요할 때 사용하세요. 예약 가능 시각을 제한할 때는 min과 max를 지정하고 허용 범위를 문구로 알립니다.",
    "date-input date-picker",
    "← / →|구간 이동;↑ / ↓|시간 조정",
    { hours: "업무 시간" },
  ],
  "date-input": [
    "생년월일처럼 값을 알고 있는 경우에 적합합니다. 저장값과 화면에 표시되는 날짜 형식을 구분하세요.",
    "date-picker time-input",
    "← / →|구간 이동;↑ / ↓|날짜 조정",
    { locale: "표시 언어" },
  ],
  calendar: [
    "날짜를 항상 보여 줄 공간이 있을 때 사용합니다. 기본 패널은 6주를 유지하며 연월 제목에서 먼 날짜로 이동할 수 있습니다.",
    "date-picker date-input",
    "방향키|날짜 이동;Enter|날짜 선택;Escape|연월 변경 종료",
    { range: "기간 선택" },
  ],
  "date-picker": [
    "한 날짜는 DateField에 label을 지정하면 입력창과 달력이 연결됩니다. 기간은 DatePicker의 range 모드로 시작일과 종료일을 함께 관리하세요.",
    "calendar date-input time-input",
    "↑ / ↓|입력 구간 조절;Enter|날짜 선택;Escape|달력 닫기",
    { limit: "예약 가능일", range: "시작일과 종료일", locale: "영문 날짜" },
  ],
  "rich-text-editor": [
    "defaultValue에 Tiptap 문서 객체를 전달하세요. onValueChange로 받은 JSON을 저장하고 다시 열 때 초기값으로 사용합니다. 읽기 전용 화면에는 readOnly를 지정하세요.",
    "textarea field",
    "← / →|도구 모음 탐색;Ctrl / ⌘ + B|굵게 전환",
    { json: "JSON 저장과 복원", readonly: "읽기 전용" },
  ],
  "number-field": [
    "값을 직접 입력할 수도 있고 조금씩 바꿀 수도 있을 때 사용합니다. 전화번호나 우편번호처럼 계산하지 않는 숫자에는 Input을 쓰세요. 통화나 단위는 format으로 표시합니다.",
    "input slider",
    "↑ / ↓|한 단계 조절;Shift + ↑ / ↓|큰 단위 조절;Home / End|최솟값과 최댓값",
    { price: "통화 표시" },
  ],
  listbox: [
    "선택지를 접지 않고 계속 보여 줄 때 사용합니다. 여러 값을 고르려면 multiple을 지정하세요. 값은 폼에 제출되지 않으므로 앱 상태로 관리합니다.",
    "select radio checkbox",
    "↑ / ↓|항목 이동;Space|선택 또는 해제;Home / End|처음과 끝",
    { many: "여러 요일 선택" },
  ],
  "token-input": [
    "정해진 목록이 없는 값을 여러 개 받을 때 사용합니다. validate로 형식을 확인하고 maxTokens로 개수를 제한하세요. name을 지정하면 같은 이름으로 값마다 하나씩 제출됩니다.",
    "input combobox email-input",
    "Enter / ,|값 추가;Backspace|빈 입력창에서 마지막 값 삭제;← / →|추가한 값 사이 이동",
    { emails: "이메일 여러 개" },
  ],
  "file-input": [
    "받을 수 있는 형식과 크기를 미리 적고, 거부된 파일은 onReject에서 이유와 함께 알리세요. 브라우저의 제한은 우회할 수 있으므로 서버에서도 확인합니다. 업로드는 앱에서 처리합니다.",
    "button field",
    "Enter / Space|파일 선택 창 열기;Tab|첨부한 파일의 삭제 버튼으로 이동",
    { single: "사진 한 장" },
  ],
  "color-picker": [
    "자주 쓰는 색은 ColorPickerSwatchItem으로 먼저 보여 주세요. 값은 #rrggbb이며 투명도를 조절하면 #rrggbbaa로 전달됩니다.",
    "popover input",
    "방향키|채도와 명도 조절;← / →|색상과 투명도 조절",
    { alpha: "투명도와 팝오버" },
  ],
  pagination: [
    "쪽 번호가 바뀌면 목록의 시작 위치로 이동하게 하세요. 한 화면에 여러 개를 둔다면 aria-label로 구분합니다.",
    "data-table table",
    "Tab|쪽 버튼 사이 이동;Enter / Space|선택한 쪽으로 이동",
    { compact: "좁은 공간" },
  ],
  tree: [
    "items에 고유한 id와 label을 지정하고 하위 항목은 children에 넣습니다. 한 단계뿐인 목록에는 Listbox가 더 간단합니다.",
    "listbox accordion",
    "↑ / ↓|항목 이동;→ / ←|펼치기와 접기;Enter / Space|선택",
    { many: "여러 팀 선택" },
  ],
  command: [
    "화면 곳곳에 흩어진 동작을 검색으로 모읍니다. 단축키로 여는 팔레트라면 Dialog 안에 넣으세요. 항목의 동작은 onClick에 지정합니다.",
    "menu combobox dialog",
    "↑ / ↓|명령 탐색;Enter|실행",
    { palette: "대화상자에서 열기" },
  ],
  carousel: [
    "모든 항목을 한눈에 비교해야 한다면 목록이나 표를 쓰세요. 슬라이드 수가 적을 때 적합하며 자동으로 넘어가지 않습니다.",
    "tabs pagination",
    "← / →|이전 또는 다음 슬라이드",
    {},
  ],
  resizable: [
    "Resizable 바로 아래에 영역과 구분선을 번갈아 두세요. 크기는 퍼센트이며 minSize로 내용이 읽히는 최소 크기를 지킵니다.",
    "drawer tabs",
    "방향키|크기 조절;Home / End|최소와 최대 크기;Enter|영역 접기",
    { vertical: "위아래로 나누기" },
  ],
  timeline: [
    "status로 끝난 일, 진행 중인 일, 예정된 일을 구분하세요. 마커의 색만으로 의미를 전달하지 말고 제목이나 시각에 함께 적습니다.",
    "progress table",
    "",
    { activity: "활동 기록" },
  ],
}
export const examplesFor = (id: string) =>
  Object.entries(content[id][3]).map(([key, label]) => ({
    key,
    label,
    path: key === "group" ? "group" : "docs/examples/" + id + "-" + key,
  }))

export const examplePath = (path: string) =>
  "src/" + (path.startsWith("docs/examples/") ? path : "examples/" + path) + ".tsx"
