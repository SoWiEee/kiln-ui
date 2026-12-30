// Kiln Label: UI SDK Label (names any control, and a press on it reaches the
// control, even a radio group or a slider) with Kiln type. See
// @ui-sdk/vue/docs/components/label.md. KField already labels its control;
// use KLabel for controls outside a field.
import { Label } from "@ui-sdk/vue/label"
import { styled } from "../kiln-styled/styled"
import "./label.css"

export const KLabel = styled(Label, "k-label")
