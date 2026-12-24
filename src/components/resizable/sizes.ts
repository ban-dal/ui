export interface PanelLimits {
  defaultSize?: number
  minSize?: number
  maxSize?: number
  collapsible?: boolean
}

/** 크기를 정하지 않은 패널에 남은 공간을 고르게 나누고 합을 100으로 맞춘다. */
export function initialSizes(panels: PanelLimits[]) {
  const fixed = panels.reduce((sum, panel) => sum + (panel.defaultSize ?? 0), 0)
  const open = panels.filter((panel) => panel.defaultSize === undefined).length
  const sizes = panels.map((panel) => panel.defaultSize ?? Math.max(0, 100 - fixed) / open)
  const total = sizes.reduce((sum, size) => sum + size, 0) || 1
  return sizes.map((size) => (size / total) * 100)
}

/** 구분선 앞 패널이 가질 수 있는 가장 작은 크기와 큰 크기. 뒤 패널의 제한도 함께 지킨다. */
export function handleRange(sizes: number[], panels: PanelLimits[], handle: number) {
  const total = sizes[handle] + sizes[handle + 1]
  const [before, after] = [panels[handle], panels[handle + 1]]
  return {
    total,
    min: Math.max(before.minSize ?? 0, total - (after.maxSize ?? 100)),
    max: Math.min(before.maxSize ?? 100, total - (after.minSize ?? 0)),
  }
}

/** 구분선 앞 패널을 `size`로 바꾼다. 접을 수 있는 패널은 최소 크기의 절반을 넘겨 줄이면 접힌다. */
export function resizeAt(sizes: number[], panels: PanelLimits[], handle: number, size: number) {
  const { total, min, max } = handleRange(sizes, panels, handle)
  const [before, after] = [panels[handle], panels[handle + 1]]
  let next = Math.min(max, Math.max(min, size))
  if (before.collapsible && size <= (before.minSize ?? 0) / 2) next = 0
  else if (after.collapsible && total - size <= (after.minSize ?? 0) / 2) next = total
  if (next === sizes[handle]) return sizes
  return sizes.with(handle, next).with(handle + 1, total - next)
}
