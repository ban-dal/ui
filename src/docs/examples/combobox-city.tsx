import { useState } from "react"

import { Combobox } from "../../index"
export default function Example() {
  const [city, setCity] = useState<string | null>("SEL")
  return (
    <>
      <Combobox
        aria-label="도시"
        value={city}
        onValueChange={setCity}
        options={[
          { value: "SEL", label: "서울" },
          { value: "PUS", label: "부산" },
        ]}
      />
      <output>{city}</output>
    </>
  )
}
