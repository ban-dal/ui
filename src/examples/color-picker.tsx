import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
} from "../index"

const labels = { "#2855bf": "파랑", "#1f7a4d": "초록", "#b45309": "주황", "#b42318": "빨강" }

export default function Example() {
  return (
    <ColorPicker aria-label="일정 색" name="color" defaultValue="#2855bf">
      <ColorPickerArea />
      <ColorPickerSlider />
      <div data-slot="row">
        <ColorPickerSwatch />
        <ColorPickerInput />
      </div>
      <ColorPickerSwatches>
        {Object.entries(labels).map(([color, label]) => (
          <ColorPickerSwatchItem key={color} value={color} aria-label={label} />
        ))}
      </ColorPickerSwatches>
    </ColorPicker>
  )
}
