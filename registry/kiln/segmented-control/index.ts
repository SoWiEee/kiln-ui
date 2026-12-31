// Kiln Segmented Control: UI SDK SegmentedControl (a radio group drawn as a row
// of buttons; arrow keys move and check) with Kiln styles. See
// @ui-sdk/vue/docs/components/segmented-control.md.
//
// Put KSegmentedControlIndicator first: a raised surface that slides behind the
// checked item on the snappy spring. Concentric corners: the track's radius is
// the item's plus the track's padding.
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from "@ui-sdk/vue/segmented-control"
import { styled } from "../kiln-styled/styled"
import "./segmented-control.css"

export const KSegmentedControl = styled(SegmentedControl, "k-segmented")
export const KSegmentedControlIndicator = styled(SegmentedControlIndicator, "k-segmented-indicator")
export const KSegmentedControlItem = styled(SegmentedControlItem, "k-segmented-item")
