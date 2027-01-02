// Kiln Collapsible: UI SDK Collapsible (one trigger shows and hides one panel;
// find in page opens it) with Kiln styles. See @ui-sdk/vue/docs/components/collapsible.md.
//
// The trigger is a ghost Kiln button with a chevron that turns when open. The
// panel animates its height on the gentle spring. Use KAccordion for a set of
// panels with headings; use this for one "show more" on its own.
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/vue/collapsible"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/material"
import "../button/button.css"
import "./collapsible.css"

export const KCollapsible = styled(Collapsible, "k-collapsible")
/** Looks like a ghost Kiln button. Pass data-variant to change it. */
export const KCollapsibleTrigger = styled(CollapsibleTrigger, "k-button k-collapsible-trigger", { "data-variant": "ghost" })
export const KCollapsiblePanel = styled(CollapsiblePanel, "k-collapsible-panel")
