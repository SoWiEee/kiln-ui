// Kiln Popover: UI SDK Popover (a non-modal dialog anchored to its trigger: focus
// moves in, Escape and an outside press close it, focus returns) with Kiln
// styles. See @ui-sdk/vue/docs/components/popover.md.
//
// A surface, so it opens on the gentle spring, growing from the trigger
// (--transform-origin). No arrow: Kiln draws no pointers on its sheets.
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@ui-sdk/vue/popover"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/material"
import "../button/button.css"
import "./popover.css"

export const KPopover = Popover
/** Looks like a Kiln button. Pass data-variant to change it (default secondary). */
export const KPopoverTrigger = styled(PopoverTrigger, "k-button", { "data-variant": "secondary" })
/** Kiln default: 8px from the trigger. */
export const KPopoverContent = styled(PopoverContent, "k-popover", { sideOffset: 8 })
export const KPopoverTitle = styled(PopoverTitle, "k-popover-title")
export const KPopoverDescription = styled(PopoverDescription, "k-popover-description")
/** Looks like a small ghost Kiln button. */
export const KPopoverClose = styled(PopoverClose, "k-button", { "data-variant": "ghost", "data-size": "sm" })
