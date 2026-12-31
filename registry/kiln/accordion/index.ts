// Kiln Accordion: UI SDK Accordion (disclosure buttons inside headings, Enter and
// Space, single or multiple open) with Kiln styles.
// See @ui-sdk/vue/docs/components/accordion.md.
//
// KAccordionHeader renders an h3. For another heading level, use its #render
// slot (UI SDK docs, Custom Rendering). The trigger draws Kiln's chevron, which turns on
// the snappy spring; the panel opens its height on the gentle spring.
// Put the panel's content in KAccordionContent: the panel animates its height,
// the content holds the padding, so nothing peeks out while it is closed.
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ui-sdk/vue/accordion"
import { styled } from "../kiln-styled/styled"
import "./accordion.css"

export const KAccordion = styled(Accordion, "k-accordion")
export const KAccordionItem = styled(AccordionItem, "k-accordion-item")
export const KAccordionHeader = styled(AccordionHeader, "k-accordion-header")
export const KAccordionTrigger = styled(AccordionTrigger, "k-accordion-trigger")
export const KAccordionPanel = styled(AccordionPanel, "k-accordion-panel")
export const KAccordionContent = styled("div", "k-accordion-content")
