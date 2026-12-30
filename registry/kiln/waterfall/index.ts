// Kiln Waterfall: UI SDK Waterfall (spans of a trace or a page's requests as
// bars on a shared time axis; a treegrid with arrow keys and expandable rows)
// with Kiln styles. See @ui-sdk/vue/docs/components/waterfall.md.
//
// Rows are a grid: the span's name, any extra cells, then the time axis. Bars
// are the accent; a selected row takes the ink blend; times are tabular mono.
// The axis has a muted hairline grid at each tick.
import {
  Waterfall,
  WaterfallAxis,
  WaterfallBar,
  WaterfallCell,
  WaterfallColumnHeader,
  WaterfallHeaderRow,
  WaterfallIndicator,
  WaterfallMark,
  WaterfallRow,
  WaterfallRowHeader,
  WaterfallTick,
} from "@ui-sdk/vue/waterfall"
import { styled } from "../kiln-styled/styled"
import "./waterfall.css"

export { visibleWaterfallRows } from "@ui-sdk/vue/waterfall"
export const KWaterfall = styled(Waterfall, "k-waterfall")
export const KWaterfallHeaderRow = styled(WaterfallHeaderRow, "k-waterfall-header-row")
export const KWaterfallColumnHeader = styled(WaterfallColumnHeader, "k-waterfall-column-header")
export const KWaterfallAxis = styled(WaterfallAxis, "k-waterfall-axis")
export const KWaterfallTick = styled(WaterfallTick, "k-waterfall-tick")
export const KWaterfallRow = styled(WaterfallRow, "k-waterfall-row")
export const KWaterfallRowHeader = styled(WaterfallRowHeader, "k-waterfall-row-header")
export const KWaterfallCell = styled(WaterfallCell, "k-waterfall-cell")
export const KWaterfallBar = styled(WaterfallBar, "k-waterfall-bar")
export const KWaterfallMark = styled(WaterfallMark, "k-waterfall-mark")
export const KWaterfallIndicator = styled(WaterfallIndicator, "k-waterfall-indicator")
