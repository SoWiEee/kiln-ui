// Kiln Scroll Area: UI SDK ScrollArea (native scrolling with styled
// scrollbars, edge indicators and follow-to-end) with Kiln styles. See
// @ui-sdk/vue/docs/components/scroll-area.md.
//
// Thin ink scrollbars that thicken on hover, and soft fades at the edges that
// still have content, so the cut-off is visible without a scrollbar. A
// viewport with nothing focusable inside takes Tab itself; give it a role and an
// aria-label.
import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaCorner,
  ScrollAreaScrollbar,
  ScrollAreaScrollToEnd,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@ui-sdk/vue/scroll-area"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/box.css"
import "./scroll-area.css"

export const KScrollArea = styled(ScrollArea, "k-scroll-area")
export const KScrollAreaViewport = styled(ScrollAreaViewport, "k-scroll-area-viewport")
export const KScrollAreaContent = styled(ScrollAreaContent, "k-scroll-area-content")
export const KScrollAreaScrollbar = styled(ScrollAreaScrollbar, "k-scroll-area-scrollbar")
export const KScrollAreaThumb = styled(ScrollAreaThumb, "k-scroll-area-thumb")
export const KScrollAreaCorner = styled(ScrollAreaCorner, "k-scroll-area-corner")
/** Draws Kiln's down arrow. Give it an aria-label, like 捲到最新. */
export const KScrollAreaScrollToEnd = styled(ScrollAreaScrollToEnd, "k-icon-button k-scroll-area-to-end")
