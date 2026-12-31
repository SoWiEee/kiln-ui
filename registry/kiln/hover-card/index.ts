// Kiln Hover Card: UI SDK HoverCard (a preview of a link on hover or keyboard
// focus; the link keeps its normal navigation) with Kiln styles. See
// @ui-sdk/vue/docs/components/hover-card.md.
//
// The trigger is a Kiln link (accent, underlined). The card is a popover surface
// on the gentle spring, growing from the link. Put nothing in it that people must
// reach: a hover card is a preview, and touch screens never show it.
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ui-sdk/vue/hover-card"
import { styled } from "../kiln-styled/styled"
import "./hover-card.css"

export const KHoverCard = HoverCard
export const KHoverCardTrigger = styled(HoverCardTrigger, "k-hover-card-trigger")
/** Kiln default: 8px from the link. */
export const KHoverCardContent = styled(HoverCardContent, "k-hover-card", { sideOffset: 8 })
