import type { ComponentPropsWithRef } from "react"

export function Label(props: ComponentPropsWithRef<"label">) {
  // eslint-disable-next-line jsx-a11y/label-has-associated-control
  return <label data-slot="label" {...props} />
}
