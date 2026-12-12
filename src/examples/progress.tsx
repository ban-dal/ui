import { Progress, ProgressLabel, ProgressValue, ProgressTrack, ProgressIndicator } from "../index"
export default function Example() {
  return (
    <>
      <Progress value={68}>
        <ProgressLabel>파일 업로드</ProgressLabel>
        <ProgressValue />
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
    </>
  )
}
