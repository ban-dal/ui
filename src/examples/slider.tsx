import {
  Slider,
  SliderValue,
  SliderControl,
  SliderTrack,
  SliderIndicator,
  SliderThumb,
} from "../index"
export default function Example() {
  return (
    <>
      <Slider defaultValue={45}>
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
