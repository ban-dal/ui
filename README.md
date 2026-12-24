# Graphite · Satin

[컴포넌트 문서 보기](https://ui.bandal.dev/)

React 19 이상을 위한 Base UI 기반 컴포넌트 패키지와 한국어 문서 사이트입니다. [DESIGN.md](./DESIGN.md)에서 색상과 모션 기준을 확인할 수 있습니다.

## 로컬 실행

```sh
npm ci
npm run dev
```

문서에는 검색, 테마 전환, 키보드 사용법, 실행 예제, 복사 가능한 코드와 속성 표가 있습니다. Ctrl+K 또는 ⌘K로 검색합니다. 예제의 저장 동작은 로컬 시뮬레이션입니다. 예제와 API에는 각각 `#select/example-form`, `#select/prop-Select-value`처럼 직접 연결할 수 있습니다. 개발 서버에서는 `/?layout=minimal#select`와 `/?layout=interactive#select`로 기본 편집형 화면과 두 가지 대안을 비교할 수 있습니다.

## 앱에서 사용

```sh
npm run build
npm pack
```

생성한 tarball을 대상 앱으로 복사하고 `npm install ./ban-dal-ui-0.1.0.tgz`로 설치합니다. npm 레지스트리에 공개되지 않은 로컬 패키지입니다.

```tsx
import "@ban-dal/ui/styles.css"
import { Button, DateField, RichTextEditor } from "@ban-dal/ui"

export function Schedule() {
  return (
    <>
      <DateField label="마감일" locale="ko-KR" />
      <RichTextEditor label="회의 메모" onValueChange={console.log} />
      <Button onClick={() => console.log("save")}>저장</Button>
    </>
  )
}
```

앱 진입점에서 스타일을 한 번 불러옵니다. 별도 Tailwind 설치가 필요 없고 글꼴은 앱에서 상속합니다. 제공 CSS는 컴포넌트의 data-slot을 대상으로 하며 최소한의 초기화 스타일을 포함합니다. 라이트와 다크를 자동 선택하며 루트의 color-scheme으로 고정할 수 있습니다. light-dark()가 지원되는 최신 브라우저를 대상으로 합니다.

## 설치한 앱에서 AI 개발 가이드 사용

앱의 `AGENTS.md`에 다음 내용을 추가하세요.

```md
UI를 작성하거나 수정할 때 먼저 `node_modules/@ban-dal/ui/dist/docs/README.md`를 읽는다.
목록에서 작업에 필요한 컴포넌트 문서를 찾아 사용 예제, 키보드 동작, API를 확인한다.
기존 컴포넌트를 우선 사용하고, 타입이 모호하면 설치된 패키지의 `dist/index.d.ts`에서 확인한다.
```

예를 들어 Select 문서는 `node_modules/@ban-dal/ui/dist/docs/components/select.md`에 있습니다.
빌드할 때 웹 문서와 같은 카탈로그, 예제, API 데이터로 Markdown을 생성합니다.

## 구성

- `src/index.ts`는 패키지 공개 진입점입니다. Button, Select, Dialog, Toast 같은 기본 부품은 Base UI에 테마와 `data-slot`을 더한 것이며 속성 이름은 Base UI를 따릅니다. Calendar, DatePicker, Tree, TokenInput, FileInput, ColorPicker, Resizable, Carousel, Pagination, Timeline, Rating처럼 Base UI에 없는 부품은 이 저장소에서 구현합니다. HoverCard, Menubar, NavigationMenu, ContextMenu, ScrollArea, Meter, Separator, Toolbar도 내보내며 사용법은 Base UI 문서와 같습니다.
- `src/styles`에 테마와 공통 상태가 있고 전용 컴포넌트는 CSS Module을 사용합니다. Input의 기본 경계는 낮은 대비를 사용하므로 라벨과 편집 단서를 제공합니다.
- `src/examples`의 기본 예제와 `src/docs/examples`의 추가 예제는 미리보기와 사용 코드에 함께 쓰입니다. `src/docs/components.ts`에 컴포넌트마다 설명, 분류, 사용법, 키보드 조작, 추가 예제, 속성 표에 넣을 Base UI 부품을 등록합니다. `src/docs/guides.ts`에서 가이드와 패턴을 관리합니다. `scripts/api.mjs`가 개발 서버 시작과 빌드 전에 속성 표를 생성합니다.
- DateField는 ISO 날짜 하나를 입력받습니다. 범위는 DatePicker 조합으로 구현합니다. RichTextEditor는 Tiptap 기반이며 초기값과 변경 결과에 JSON을 사용합니다. 저장과 서버 검증은 앱에서 담당합니다.
- `dist`에 ESM, 타입 선언, 스타일이 생성됩니다. `dist-docs`는 독립적으로 배포 가능한 정적 사이트입니다.

## 검증

```sh
npm run lint
npx playwright install chromium
npm test
npm run build
npm run test:docs
```

로컬 Chrome을 사용하려면 PowerShell에서 `$env:CHROME="1"`을 설정합니다. 문서 검사는 빌드된 페이지에서 axe-core와 가로 넘침, 실제 테마 배경색을 확인합니다. 스크린 리더와 실제 터치 기기 검증은 별도로 진행합니다.
