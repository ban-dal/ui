import { Button } from "../../index"
export default function Example() {
  return (
    <>
      {(["sm", "md", "lg"] as const).map((size) => (
        <Button key={size} size={size}>
          {size}
        </Button>
      ))}
    </>
  )
}
