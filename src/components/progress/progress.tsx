import { Progress as Base } from "@base-ui/react/progress"
import { part } from "../shared/part"
import { progressStyles as css } from "./styles"

export const Progress = part(Base.Root, "progress", css.root)
export const ProgressLabel = part(Base.Label, "progress-label", css.label)
export const ProgressValue = part(Base.Value, "progress-value", css.value)
export const ProgressTrack = part(Base.Track, "progress-track", css.track)
export const ProgressIndicator = part(Base.Indicator, "progress-indicator", css.indicator)
