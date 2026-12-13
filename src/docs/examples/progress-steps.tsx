import {
  Progress,
  ProgressLabel,
  ProgressValue,
  ProgressTrack,
  ProgressIndicator,
} from "../../index"
export default function Example() {
  return (
    <>
      <Progress value={3} max={5}>
        <ProgressLabel>가입 절차 (3/5)</ProgressLabel>
        <ProgressValue />
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
    </>
  )
}
