// Kiln Date Input: UI SDK DateInput (one spinbutton per date part in the
// locale's order: digits, arrows, Page Up and Down, paste, form value in ISO)
// with Kiln styles. See @ui-sdk/vue/docs/components/date-input.md.
//
// KDateInput renders its segments as KDateInputSegment, so every part is a Kiln
// part. Pass your own default slot to change them, as in UI SDK's Custom
// Rendering. Digits are tabular, so the field does not shift while typing.
import { DateInput, DateInputSegment } from "@ui-sdk/vue/date-input"
import { segmented } from "./segmented"
import "../kiln-styled/box.css"
import "./date-input.css"

export const KDateInputSegment = segmented.part(DateInputSegment)
export const KDateInput = segmented.root(DateInput, KDateInputSegment, "k-date-input")
