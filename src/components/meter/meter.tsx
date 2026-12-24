import { Meter as Base } from "@base-ui/react/meter"
import { part } from "../shared/part"
import { meterStyles as css } from "./styles"

export const Meter = part(Base.Root, "meter", css.root)
export const MeterLabel = part(Base.Label, "meter-label", css.label)
export const MeterValue = part(Base.Value, "meter-value", css.value)
export const MeterTrack = part(Base.Track, "meter-track", css.track)
export const MeterIndicator = part(Base.Indicator, "meter-indicator", css.indicator)
