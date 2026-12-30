// Kiln Progress: UI SDK Progress (a progressbar named by its label, with an
// indeterminate state) with Kiln styles. See @ui-sdk/vue/docs/components/progress.md.
//
// The fill is the accent. Indeterminate shows a still, striped track instead of a
// looping sweep: motion that loops says "live", and an unknown wait is not news.
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from "@ui-sdk/vue/progress"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/bar.css"
import "./progress.css"

export const KProgress = styled(Progress, "k-bar k-progress")
export const KProgressLabel = styled(ProgressLabel, "k-bar-label")
export const KProgressValue = styled(ProgressValue, "k-bar-value")
export const KProgressTrack = styled(ProgressTrack, "k-bar-track")
export const KProgressIndicator = styled(ProgressIndicator, "k-bar-indicator")
