type Guide = {
  title: string
  summary: string
  sections: [string, string, string?][]
  links: string[]
  example?: string
}
export const guides: Record<string, Guide> = {
  start: {
    title: "Graphite",
    summary:
      "React 19 이상에서 사용하는 @ban-dal/ui 디자인 시스템입니다. 예제를 실행하고 필요한 코드를 프로젝트에 가져가세요.",
    sections: [
      [
        "패키지 설치",
        "현재는 저장소에서 만든 로컬 패키지로 설치합니다. 패키지 파일을 받았다면 다음 단계로 이동하세요. 저장소 루트에서 다음 명령을 실행합니다.",
        "build.sh",
      ],
      [
        "앱에 연결",
        "생성한 tgz 파일을 앱 루트로 복사한 뒤 설치하세요. 파일 이름의 버전을 받은 패키지와 맞춰 주세요.",
        "install.sh",
      ],
      [
        "첫 번째 버튼",
        "앱 진입점에서 스타일을 한 번 불러오세요. 아래 Save를 렌더링하면 기본 버튼이 표시됩니다. Tailwind 설치는 필요하지 않습니다.",
        "save.tsx",
      ],
      [
        "화면 확인",
        "버튼이 기본 HTML 모양이라면 스타일 import와 전역 CSS의 적용 순서를 확인하세요. 예제에서 Lucide 아이콘을 가져올 때는 앱에도 lucide-react를 설치하세요.",
      ],
    ],
    links: ["components", "theme", "ai", "button"],
  },
  theme: {
    title: "테마와 글꼴",
    summary: "앱의 글꼴과 색상 모드를 사용하고 컨트롤에는 정해진 크기와 강조 옵션을 적용합니다.",
    sections: [
      [
        "색상 모드",
        "기본값은 시스템 설정입니다. 앱의 테마 스위치에서 루트 color-scheme을 light 또는 dark로 지정하세요. 특정 영역만 바꾸려면 그 영역에 적용합니다.",
        "theme.tsx",
      ],
      [
        "글꼴 상속",
        "패키지에 글꼴 파일은 포함되지 않습니다. 문서에서는 영문과 숫자에 Geist Variable, 한글에 Pretendard Variable을 사용합니다.",
      ],
      [
        "상태 표현",
        "기본 버튼은 블루로, 선택값은 무채색으로 표시합니다. 입력 오류에는 수정 방법을 함께 표시하고, 키보드 포커스 표시를 제거하지 마세요.",
      ],
    ],
    links: ["button", "input", "accessibility"],
  },
  ai: {
    title: "AI 개발 가이드",
    summary: "설치된 버전의 예제와 API를 코딩 에이전트의 기준으로 사용합니다.",
    sections: [
      [
        "프로젝트 지침",
        "사용하는 앱의 AGENTS.md에 아래 내용을 추가하세요. 패키지를 업데이트하면 함께 설치된 문서도 바뀝니다.",
        "agents.md",
      ],
      [
        "검토 순서",
        "dist/docs/README.md에서 문서를 찾고 components 아래의 예제와 API를 대조합니다. 타입이 모호하면 dist/index.d.ts에서 공개 경로를 따라가세요. 소스 내부 경로는 앱에서 가져오지 않습니다.",
      ],
    ],
    links: ["start", "forms"],
  },
  choice: {
    title: "컴포넌트 선택",
    summary: "사용자가 결과를 확정하는 시점과 선택지의 수를 먼저 확인하세요.",
    sections: [
      [
        "목록에서 선택",
        "모든 선택지를 비교해야 하면 Radio, 공간을 줄이려면 Select, 검색으로 좁혀야 하면 Combobox를 사용합니다.",
      ],
      [
        "설정과 동의",
        "즉시 적용할 설정에는 Switch를, 제출 전 확인할 항목에는 Checkbox를 사용합니다.",
      ],
      [
        "날짜 입력",
        "값을 알고 있다면 DateInput, 달력이 항상 필요하면 Calendar, 입력과 달력을 함께 쓰려면 DateField를 선택합니다.",
      ],
      [
        "피드백",
        "잠깐 알릴 저장 결과는 Toast, 사용자 결정이 필요한 삭제는 AlertDialog, 입력 오류는 해당 필드에서 안내하세요.",
      ],
    ],
    links: ["radio", "select", "combobox", "date-picker"],
  },
  forms: {
    title: "폼과 유효성 검사",
    summary: "라벨, 값, 오류 메시지를 같은 입력에 연결하세요.",
    sections: [
      [
        "제출 값",
        "컨트롤의 name을 지정하고 FormData로 값을 읽습니다. Listbox는 폼에 값을 제출하지 않습니다. Select에서는 보이는 이름과 제출되는 value가 다를 수 있습니다.",
      ],
      [
        "오류 처리",
        "첫 입력부터 오류를 표시하지 마세요. 제출 실패 시 첫 오류 필드에 포커스를 돌리고 invalid와 aria-describedby를 같이 갱신하세요. 아래 예제에서 한 글자만 입력하고 확인을 누르세요.",
      ],
    ],
    example: "input",
    links: ["input", "field", "select"],
  },
  state: {
    title: "상태 관리",
    summary: "값을 소유하는 곳을 하나로 정하면 초기화와 외부 변경을 예측하기 쉽습니다.",
    sections: [
      [
        "초기값만 지정",
        "첫 표시 후 컨트롤에 맡길 값은 defaultValue 또는 defaultChecked로 설정합니다.",
      ],
      [
        "앱에서 제어",
        "다른 화면에도 값을 보여 주려면 value와 onValueChange, 스위치라면 checked와 onCheckedChange를 함께 전달하세요. 초기값과 제어값을 동시에 전달하지 마세요.",
      ],
    ],
    example: "docs/examples/switch-controlled",
    links: ["switch", "select", "combobox"],
  },
  accessibility: {
    title: "접근성",
    summary: "키보드와 보조 기술로 같은 작업을 완료할 수 있는지 확인하세요.",
    sections: [
      [
        "이름과 설명",
        "보이는 라벨을 우선합니다. 아이콘 버튼에는 동작 이름을 주고 장식 아이콘은 aria-hidden으로 숨기세요.",
      ],
      [
        "포커스 확인",
        "Tab과 Shift + Tab으로 순서와 포커스 표시를 확인하세요. 대화상자를 열어 Escape로 닫은 뒤 시작 버튼으로 돌아오는지 점검합니다.",
      ],
      [
        "상태 전달",
        "오류나 완료 상태를 색으로만 구분하지 마세요. 중요한 안내를 자동으로 사라지는 토스트에만 담지 않습니다.",
      ],
    ],
    links: ["field", "dialog", "tooltip", "motion"],
  },
  motion: {
    title: "애니메이션",
    summary: "동작은 컨트롤의 상태 변화와 팝업의 시작 위치를 알려 줍니다.",
    sections: [
      [
        "상태 전환",
        "Switch는 180ms 동안 손잡이가 늘어나며 이동합니다. Select와 Popover는 열릴 때 200ms, 닫힐 때 140ms를 사용합니다.",
      ],
      [
        "동작 줄이기",
        "운영체제의 동작 줄이기를 켜고 다시 조작하세요. 이동 효과 없이도 체크와 선택값이 구분되어야 합니다. 앱에서 추가한 효과에도 prefers-reduced-motion을 적용하세요.",
      ],
    ],
    example: "switch",
    links: ["switch", "select", "popover"],
  },
  changes: {
    title: "변경사항",
    summary: "현재 저장소의 주요 변경 내역입니다.",
    sections: [
      [
        "Base UI로 전환",
        "내부 구현을 ui-sdk에서 Base UI로 바꿨습니다. 부품 이름은 대부분 그대로이고 속성은 Base UI를 따릅니다. 앱에서 ui-sdk를 직접 설치했다면 제거하세요.",
      ],
      [
        "바꿔야 할 코드",
        "Menu의 onAction은 항목마다 onClick으로, OTPInput의 maxLength는 length로, Tabs의 activation은 TabsList의 activateOnFocus로 옮기세요. Toast는 createToaster 대신 createToastManager를 쓰고 ToastRegion에 toastManager로 전달합니다. Select의 안내 문구는 SelectValue의 placeholder에 지정합니다.",
      ],
      [
        "동작이 달라진 부분",
        "Select와 Menu의 비활성 항목은 방향키로 포커스를 받지만 선택되지 않습니다. Rating은 1점 단위로만 선택합니다. confirm과 create…Controller 함수, 전역 toast, 단축키 훅은 제공하지 않습니다.",
      ],
      [
        "새 컴포넌트",
        "Listbox, NumberField, TokenInput, FileInput, ColorPicker, Command, Pagination, Tree, Resizable, Carousel, Timeline 문서를 추가했습니다. Select와 Menu 안에서 항목을 검색할 수도 있습니다.",
      ],
      [
        "문서",
        "예제별 코드와 API 속성 링크를 지원합니다. 설치한 패키지의 dist/docs에서도 가이드와 예제를 읽을 수 있습니다.",
      ],
      [
        "컴포넌트",
        "Group으로 입력 컨트롤을 연결할 수 있습니다. Calendar는 기본 6주를 표시하며 상단에서 연월을 변경할 수 있습니다.",
      ],
    ],
    links: ["select", "menu", "toast", "listbox"],
  },
}
const patternNotes: Record<string, [string, string]> = {
  login: [
    "인증 요청 연결",
    "제출 이벤트에서 FormData를 읽어 앱의 인증 함수에 전달하세요. 인증 실패 시 이메일은 유지하고 서버가 돌려준 안내를 폼 안에 표시하세요.",
  ],
  signup: [
    "필수 정보 검토",
    "수집할 값마다 name을 지정하고 약관 동의 여부를 서버에서도 확인하세요. 가입에 실패해도 사용자가 입력한 다른 값은 유지합니다.",
  ],
  filter: [
    "조건 결합",
    "검색어와 스위치 상태를 별도로 관리하고, 두 조건을 모두 만족한 항목을 표시합니다. 결과가 없을 때는 조건을 바꿀 수 있도록 검색창을 유지하세요.",
  ],
  schedule: [
    "날짜와 시간 저장",
    "제목, 날짜, 시각을 따로 제출합니다. 여러 지역에서 쓰는 앱에서는 시간대를 별도로 받아 날짜와 시각을 결합하세요.",
  ],
  settings: [
    "변경 사항 저장",
    "앱 설정과 연결할 때는 각 Switch에 checked와 onCheckedChange를 전달하세요. 저장 실패 시 이전 상태를 복원하고 해당 항목 옆에 이유를 표시합니다.",
  ],
  remove: [
    "서버 작업 연결",
    "실제 삭제 요청이 끝날 때까지 중복 실행을 막으세요. 실패하면 대화상자 안에 이유를 표시하고, 성공하면 목록에서 다음으로 이동할 곳에 포커스를 두세요.",
  ],
}
export const patterns: Record<string, Guide> = Object.fromEntries(
  [
    [
      "login",
      "로그인",
      "이메일과 기존 비밀번호를 입력받습니다. 실제 인증 요청은 보내지 않습니다.",
      "email-input password-input",
    ],
    [
      "signup",
      "회원가입",
      "필수 정보와 약관 동의를 제출 시 확인합니다. 계정은 생성되지 않습니다.",
      "input checkbox",
    ],
    [
      "filter",
      "검색 및 필터",
      "검색어와 내 문서 조건을 함께 바꿔 결과를 좁혀 보세요.",
      "input switch",
    ],
    [
      "schedule",
      "일정 등록",
      "날짜와 시간을 별도 필드에 입력하고 제출된 값을 확인하세요.",
      "date-picker time-input",
    ],
    [
      "settings",
      "설정 화면",
      "알림 채널을 개별적으로 켜고 끕니다. 설정은 예제 안에서만 유지됩니다.",
      "switch checkbox",
    ],
    [
      "remove",
      "삭제 확인",
      "확정 전 대상으로 돌아갈 기회를 제공합니다. 예제 안에서만 삭제 상태를 변경합니다.",
      "alert-dialog button",
    ],
  ].map(([id, title, summary, related]) => [
    id,
    {
      title,
      summary,
      example: "docs/examples/" + (id === "remove" ? "alert-dialog-remove" : id),
      sections: [patternNotes[id]!],
      links: related.split(" "),
    },
  ]),
)
export const pages = { ...guides, ...patterns }
