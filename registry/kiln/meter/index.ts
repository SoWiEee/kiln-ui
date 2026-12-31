// Kiln Meter: UI SDK Meter (a measurement in a known range, like storage used)
// with Kiln styles. See @ui-sdk/vue/docs/components/meter.md.
//
// Same bar as KProgress. A meter is a reading, not a task, so use it for quotas
// and scores and KProgress for things that finish.
import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@ui-sdk/vue/meter"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/bar.css"

export const KMeter = styled(Meter, "k-bar k-meter")
export const KMeterLabel = styled(MeterLabel, "k-bar-label")
export const KMeterValue = styled(MeterValue, "k-bar-value")
export const KMeterTrack = styled(MeterTrack, "k-bar-track")
export const KMeterIndicator = styled(MeterIndicator, "k-bar-indicator")
