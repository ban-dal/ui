import { Avatar, AvatarFallback } from "../../index"
export default function Example() {
  return (
    <>
      {["민지", "지원", "서준"].map((name) => (
        <Avatar key={name} role="img" aria-label={name}>
          <AvatarFallback>{name[0]}</AvatarFallback>
        </Avatar>
      ))}
    </>
  )
}
