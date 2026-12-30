// Kiln Number Input: UI SDK NumberInput (arrow keys, Shift and Alt steps, Home
// and End, locale formats, held buttons repeat) with Kiln styles. See
// @ui-sdk/vue/docs/components/number-input.md.
//
// Put decrement, control and increment in KNumberInputGroup: one box. The step
// buttons draw Kiln's minus and plus, so give them only an aria-label. Digits
// are tabular, so the value does not shift as it changes.
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
} from "@ui-sdk/vue/number-input"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/box.css"
import "./number-input.css"

export const KNumberInput = styled(NumberInput, "k-number-input")
export const KNumberInputGroup = styled(NumberInputGroup, "k-box k-number-input-group")
export const KNumberInputControl = styled(NumberInputControl, "k-box-input k-number-input-control")
export const KNumberInputDecrement = styled(NumberInputDecrement, "k-icon-button k-number-input-decrement")
export const KNumberInputIncrement = styled(NumberInputIncrement, "k-icon-button k-number-input-increment")
/** Drag across it (usually the label) to change the value. */
export const KNumberInputScrubArea = styled(NumberInputScrubArea, "k-number-input-scrub-area")
export const KNumberInputScrubAreaCursor = styled(NumberInputScrubAreaCursor, "k-number-input-scrub-cursor")
