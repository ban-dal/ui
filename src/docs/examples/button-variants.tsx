import { Button } from "../../index"
export default function Example() {
  return (
    <>
      {(["default", "secondary", "outline", "ghost", "destructive"] as const).map((v) => (
        <Button key={v} variant={v}>
          {v}
        </Button>
      ))}
    </>
  )
}
