import { RadioGroup, Radio, RadioIndicator } from "../../index"
export default function Example() {
  return (
    <>
      <RadioGroup aria-label="공개 범위" defaultValue="팀">
        {["나만", "팀", "전체"].map((v) => (
          <label data-slot="label" key={v}>
            <Radio disabled={v === "전체"} value={v}>
              <RadioIndicator />
            </Radio>
            {v}
          </label>
        ))}
      </RadioGroup>
    </>
  )
}
