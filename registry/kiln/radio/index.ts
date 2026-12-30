// Kiln Radio: UI SDK RadioGroup (roving focus, arrow keys check) with Kiln
// styles. See @ui-sdk/vue/docs/components/radio.md.
import { Radio, RadioGroup, RadioIndicator } from "@ui-sdk/vue/radio"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/choice.css"
import "./radio.css"

export const KRadioGroup = styled(RadioGroup, "k-radio-group")
export const KRadio = styled(Radio, "k-radio")
/** The dot; it grows in on the snappy spring. */
export const KRadioIndicator = styled(RadioIndicator, "k-radio-indicator")
/** Wraps a radio and its text so the whole label checks it. */
export const KRadioLabel = styled("label", "k-choice")
