import { Switch, SwitchThumb } from "../index"
export default function Example() {
  return (
    <>
      <label data-slot="label">
        <Switch defaultChecked>
          <SwitchThumb />
        </Switch>
        일정 알림
      </label>
    </>
  )
}
