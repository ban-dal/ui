import { EditorContent, useEditor, useEditorState } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import { Toolbar, ToolbarButton } from "@ui-sdk/react/toolbar"
import {
  Bold,
  Italic,
  Strikethrough,
  Heading2,
  List,
  ListOrdered,
  Quote,
  Undo2,
  Redo2,
} from "lucide-react"
import { useEffect } from "react"
import type { RichTextEditorProps } from "../types"
import { editorStyles as css } from "../styles"
const tools = [
  ["bold", "굵게", Bold, "toggleBold"],
  ["italic", "기울임", Italic, "toggleItalic"],
  ["strike", "취소선", Strikethrough, "toggleStrike"],
  ["heading", "제목", Heading2, "toggleHeading"],
  ["bulletList", "글머리 목록", List, "toggleBulletList"],
  ["orderedList", "번호 목록", ListOrdered, "toggleOrderedList"],
  ["blockquote", "인용", Quote, "toggleBlockquote"],
  ["undo", "실행 취소", Undo2, "undo"],
  ["redo", "다시 실행", Redo2, "redo"],
] as const
export function RichTextEditor({
  label,
  defaultValue,
  onValueChange,
  readOnly = false,
  className,
}: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [StarterKit.configure({ link: false })],
    content: defaultValue,
    immediatelyRender: false,
    editable: !readOnly,
    injectCSS: false,
    editorProps: { attributes: { role: "textbox", "aria-multiline": "true", "aria-label": label } },
    onUpdate: ({ editor }) => onValueChange?.(editor.getJSON()),
  })
  useEffect(() => {
    editor?.setEditable(!readOnly, false)
    editor?.setOptions({
      editorProps: {
        attributes: {
          role: "textbox",
          "aria-multiline": "true",
          "aria-label": label,
          "aria-readonly": String(readOnly),
        },
      },
    })
  }, [editor, label, readOnly])
  const active = useEditorState({
    editor,
    selector: ({ editor: e }) => tools.map(([name]) => e?.isActive(name)),
  })
  return (
    <div className={[css.root, className].filter(Boolean).join(" ")}>
      {!readOnly && editor && (
        <Toolbar aria-label={label + " 서식"}>
          {tools.map(([name, title, Icon, command], i) => (
            <ToolbarButton
              key={name}
              aria-label={title}
              title={title}
              aria-pressed={name === "undo" || name === "redo" ? undefined : active?.[i]}
              onClick={() => {
                const c = editor.chain().focus()
                if (command === "toggleHeading") c.toggleHeading({ level: 2 }).run()
                else c[command]().run()
              }}
            >
              <Icon size={17} aria-hidden />
            </ToolbarButton>
          ))}
        </Toolbar>
      )}
      <EditorContent editor={editor} />
    </div>
  )
}
