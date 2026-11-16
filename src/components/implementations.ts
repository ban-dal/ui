export const implementations = [
  { id: "ui-sdk", title: "ui-sdk" },
  { id: "base-ui", title: "Base UI" },
] as const

export type ImplementationId = (typeof implementations)[number]["id"]

export const defaultImplementation: ImplementationId = "ui-sdk"
