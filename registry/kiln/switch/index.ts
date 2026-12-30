// Kiln Switch: UI SDK Switch with Kiln styles.
// See @ui-sdk/vue/docs/components/switch.md.
import { Switch, SwitchThumb } from "@ui-sdk/vue/switch"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/choice.css"
import "./switch.css"

export const KSwitch = styled(Switch, "k-switch")
/** Slides on the snappy spring. */
export const KSwitchThumb = styled(SwitchThumb, "k-switch-thumb")
/** Wraps a switch and its text so the whole label toggles it. */
export const KSwitchLabel = styled("label", "k-choice")
