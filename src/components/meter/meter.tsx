import { Meter as Base } from "@base-ui/react/meter"
import field from "../shared/field.module.css"
import gauge from "../shared/gauge.module.css"
import { part } from "../shared/part"

export const Meter = part(Base.Root, "meter", gauge.root)
export const MeterLabel = part(Base.Label, "meter-label", field.label)
export const MeterValue = part(Base.Value, "meter-value", field.value)
export const MeterTrack = part(Base.Track, "meter-track", gauge.track)
export const MeterIndicator = part(Base.Indicator, "meter-indicator", gauge.indicator)
