import { useState } from "react"
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerEyeDropper,
  ColorPickerInput,
  ColorPickerSlider,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../index"

export default function Example() {
  const [color, setColor] = useState("#1f7a4dcc")
  return (
    <>
      <Popover>
        <PopoverTrigger>강조 색 바꾸기</PopoverTrigger>
        <PopoverContent>
          <ColorPicker aria-label="강조 색" value={color} onValueChange={setColor}>
            <ColorPickerArea />
            <ColorPickerSlider />
            <ColorPickerSlider channel="alpha" />
            <div data-slot="row">
              <ColorPickerEyeDropper />
              <ColorPickerInput />
            </div>
          </ColorPicker>
        </PopoverContent>
      </Popover>
      <output>{color}</output>
    </>
  )
}
