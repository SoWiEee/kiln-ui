// Kiln Toggle: UI SDK Toggle and ToggleGroup (aria-pressed buttons; a group is
// one tab stop with arrow keys) with Kiln styles. See @ui-sdk/vue/docs/components/toggle.md.
//
// Unpressed looks like a ghost button. Pressed takes the accent fill with
// on-accent ink, like every Kiln on state: the change must reach 3:1.
// data-size="sm" for a compact row.
import { Toggle, ToggleGroup, ToggleIcon } from "@ui-sdk/vue/toggle"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/icon.css"
import "./toggle.css"

export const KToggle = styled(Toggle, "k-toggle")
export const KToggleIcon = styled(ToggleIcon, "k-toggle-icon")
export const KToggleGroup = styled(ToggleGroup, "k-toggle-group")
