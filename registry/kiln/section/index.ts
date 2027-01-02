// Kiln Section: a full-width band of felt in one of the design system's tones,
// and the paper sheet that carries text on it.
//
// <KSection data-tone="moss"> recolours everything inside through --t-*
// variables; parts only read those. Give neighbours different tones, and pick
// three or four per page. Put running text on a <KSheet>: on caramel and moss,
// white only reaches 3:1, so it is for headings of 24px and up.
//
// Tones: butter (default), pistachio, dawn, sky, blush, caramel, moss, lime,
// olive, cocoa. data-scribble adds the hand-drawn lines (openings and closings).
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/material"
import "./section.css"

export const KSection = styled("section", "k-section", { "data-tone": "butter" })
/** Centres a section's content at the design system's reading width. */
export const KSectionBody = styled("div", "k-section-body")
export const KSectionTitle = styled("h2", "k-section-title")
/** A torn paper sheet. data-tone is inherited from the section around it. */
export const KSheet = styled("div", "k-sheet")
/** The wavy rule used inside sheets. */
export const KWave = styled("hr", "k-wave")
