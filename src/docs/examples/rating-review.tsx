import { Star } from "lucide-react"
import { Rating, RatingItem } from "../../index"
export default function Example() {
  return (
    <>
      <Rating readOnly aria-label="만족도" defaultValue={4}>
        <RatingItem>
          <Star aria-hidden />
        </RatingItem>
      </Rating>
    </>
  )
}
