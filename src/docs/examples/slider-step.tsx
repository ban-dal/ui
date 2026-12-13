import {
  Slider,
  SliderValue,
  SliderControl,
  SliderTrack,
  SliderIndicator,
  SliderThumb,
} from "../../index"
export default function Example() {
  return (
    <>
      <Slider min={0} max={100} step={10} defaultValue={40}>
        <SliderValue />
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb aria-label="음량" />
          </SliderTrack>
        </SliderControl>
      </Slider>
    </>
  )
}
