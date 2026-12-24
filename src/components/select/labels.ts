import { Children, isValidElement, type ComponentType, type ReactNode } from "react"

type Labels = { value: unknown; label: ReactNode }[]

/**
 * JSX에 적은 항목에서 값과 이름을 모은다. Base UI는 `items`가 없으면 목록이 열리기 전까지
 * 이름을 알 수 없어 `value`를 그대로 표시한다. 다른 컴포넌트 안에 숨은 항목은 찾을 수 없으므로
 * 그때는 `items`를 직접 전달해야 한다.
 */
export function collectLabels(
  children: ReactNode,
  Item: ComponentType<never>,
  Indicator: ComponentType<never>,
  Text: ComponentType<never>,
  labels: Labels = [],
): Labels {
  Children.forEach(children, (child) => {
    if (!isValidElement<{ value?: unknown; children?: ReactNode }>(child)) return
    if (child.type === Item) {
      labels.push({
        value: child.props.value,
        label: Children.toArray(child.props.children).flatMap((node) => {
          if (!isValidElement<{ children?: ReactNode }>(node)) return node
          if (node.type === Indicator) return []
          // ItemText는 항목 밖에서 렌더링하면 오류가 나므로 내용만 꺼낸다.
          return node.type === Text ? Children.toArray(node.props.children) : node
        }),
      })
    } else {
      collectLabels(child.props.children, Item, Indicator, Text, labels)
    }
  })
  return labels
}
