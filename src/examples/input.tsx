import type { ComponentProps } from "react"
import { useState, useId } from "react"
import { Pencil } from "lucide-react"
import { Input, Button } from "../index"
export default function Example(
  options: Pick<ComponentProps<typeof Input>, "size" | "clearable" | "readOnly">,
) {
  const [name, setName] = useState("")
  const [tried, setTried] = useState(false)
  const id = useId()
  const invalid = name.trim().length < 2
  return (
    <>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          setTried(true)
          if (invalid) document.getElementById(id)?.focus()
        }}
      >
        <label htmlFor={id}>일정 이름</label>
        <Input
          {...options}
          id={id}
          value={name}
          placeholder="디자인 리뷰"
          endAddon={<Pencil aria-hidden size={16} />}
          invalid={tried && invalid}
          onValueChange={setName}
          aria-describedby={id + "-hint"}
        />
        <p
          role="status"
          id={id + "-hint"}
          style={{ color: tried && invalid ? "var(--text-color-error)" : undefined }}
        >
          {tried && invalid
            ? "일정 이름을 2자 이상 입력해 주세요."
            : tried
              ? "사용 가능한 이름입니다."
              : "2자 이상 입력하세요."}
        </p>
        <Button type="submit">확인</Button>
      </form>
    </>
  )
}
