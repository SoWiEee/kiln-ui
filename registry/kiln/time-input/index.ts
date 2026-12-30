// Kiln Time Input: UI SDK TimeInput (hour, minute and AM/PM segments in the
// locale's order) with Kiln styles, drawn like KDateInput. See
// @ui-sdk/vue/docs/components/time-input.md.
import { TimeInput, TimeInputSegment } from "@ui-sdk/vue/time-input"
import { segmented } from "../date-input/segmented"
import "../kiln-styled/box.css"
import "../date-input/date-input.css"

export const KTimeInputSegment = segmented.part(TimeInputSegment)
export const KTimeInput = segmented.root(TimeInput, KTimeInputSegment, "k-time-input")
