// Kiln Checkbox: UI SDK Checkbox (checked, mixed, groups, forms) with Kiln
// styles. See @ui-sdk/vue/docs/components/checkbox.md.
import { Checkbox, CheckboxGroup, CheckboxIndicator } from "@ui-sdk/vue/checkbox"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/choice.css"
import "./checkbox.css"

export const KCheckbox = styled(Checkbox, "k-checkbox")
/** Draws the check (or the dash while mixed); it pops in on the snappy spring. */
export const KCheckboxIndicator = styled(CheckboxIndicator, "k-checkbox-indicator")
export const KCheckboxGroup = styled(CheckboxGroup, "k-choice-group")
/** Wraps a checkbox and its text so the whole label toggles it. */
export const KCheckboxLabel = styled("label", "k-choice")
