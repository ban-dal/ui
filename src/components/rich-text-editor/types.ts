import type { JSONContent } from "@tiptap/react"
export interface RichTextEditorProps {
  label: string
  defaultValue?: JSONContent
  onValueChange?: (doc: JSONContent) => void
  readOnly?: boolean
  className?: string
}
