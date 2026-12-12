import { Avatar, AvatarFallback } from "../index"
export default function Example() {
  return (
    <>
      <Avatar role="img" aria-label="김도현">
        <AvatarFallback>DH</AvatarFallback>
      </Avatar>
    </>
  )
}
