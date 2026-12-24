import { describe, expect, it } from "vitest"
import { initialSizes, resizeAt } from "./sizes"

describe("resizeAt", () => {
  const panels = [{ minSize: 20, collapsible: true }, { minSize: 30 }, {}]

  // 필수 7/10 (빈도 4 + 치명도 3): 실패하면 패널이 겹치거나 화면 밖으로 밀려 내용을 볼 수 없다.
  it("제한을 넘겨 옮기면 양쪽 패널의 최소 크기에서 멈추고 합은 100을 유지한다", () => {
    expect(resizeAt([40, 40, 20], panels, 0, 90)).toEqual([50, 30, 20])
    expect(resizeAt([40, 40, 20], panels, 0, 15)).toEqual([20, 60, 20])
  })

  // 필수 6/10 (빈도 3 + 치명도 3): 실패하면 접은 패널이 끼어 다시 열 수 없다.
  it("접을 수 있는 패널은 최소 크기의 절반보다 줄이면 0이 된다", () => {
    expect(resizeAt([40, 40, 20], panels, 0, 5)).toEqual([0, 80, 20])
    expect(resizeAt([0, 80, 20], panels, 0, 25)).toEqual([25, 55, 20])
  })

  // 필수 7/10 (빈도 4 + 치명도 3): 실패하면 처음부터 패널이 영역을 벗어나거나 빈 공간이 남는다.
  it("일부 크기만 정하면 남은 공간을 나눠 합이 100인 크기를 반환한다", () => {
    expect(initialSizes([{ defaultSize: 40 }, {}, {}])).toEqual([40, 30, 30])
  })
})
