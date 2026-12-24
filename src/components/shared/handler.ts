/** 넘긴 핸들러를 먼저 실행한다. 핸들러가 `preventDefault()`를 호출하면 부품의 기본 동작은 하지 않는다. */
export function handle<Event extends { defaultPrevented: boolean }>(
  event: Event,
  handler: ((event: Event) => void) | undefined,
  own: (event: Event) => void,
) {
  handler?.(event)
  if (!event.defaultPrevented) own(event)
}
