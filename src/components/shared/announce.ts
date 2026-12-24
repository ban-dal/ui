let region: HTMLElement | undefined

/** 화면에 표시하지 않고 스크린 리더에만 상태를 알린다. */
export function announce(message: string) {
  if (!region?.isConnected) {
    region = document.createElement("div")
    region.dataset.slot = "visually-hidden"
    region.setAttribute("role", "status")
    document.body.append(region)
  }
  // 같은 문구도 다시 읽도록 비운 뒤 다음 프레임에 넣는다.
  region.textContent = ""
  requestAnimationFrame(() => {
    if (region) region.textContent = message
  })
}
