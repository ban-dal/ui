import { LoaderCircle } from "lucide-react"
import { buttonSpinnerClassName } from "./styles"
export function ButtonSpinner({ text }: { text: string }) {
  return (
    <span aria-hidden="true" className={buttonSpinnerClassName}>
      <LoaderCircle size={16} />
      {text}
    </span>
  )
}
