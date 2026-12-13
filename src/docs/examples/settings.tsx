import { Switch, SwitchThumb } from "../../index"
export default function Example() {
  return (
    <div data-slot="stack">
      {["이메일 알림", "앱 알림"].map((name) => (
        <label key={name} data-slot="label">
          <Switch defaultChecked={name === "앱 알림"}>
            <SwitchThumb />
          </Switch>
          {name}
        </label>
      ))}
    </div>
  )
}
