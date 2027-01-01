// Kiln Header: one row at the top of a site: brand, page tabs, and room at the
// end for an action. Plain HTML, so links behave as links.
//
// <KHeader> > <KHeaderBar> > <KHeaderBrand href>, <KHeaderNav> with a
// <KHeaderLink href> per page, then <KHeaderEnd>. Mark the current page with
// aria-current="page". A router link or a button can be a tab too: give it
// class="k-header-link" and data-kiln.
//
// The header has no menu button. On a narrow screen either hide KHeaderNav and
// open your own KDrawer from KHeaderEnd, or leave it: the tabs scroll sideways.
import { styled } from "../kiln-styled/styled"
import "./header.css"

export const KHeader = styled("header", "k-header")
export const KHeaderBar = styled("div", "k-header-bar")
/** A link home: put the logo (an img or svg) before the name. */
export const KHeaderBrand = styled("a", "k-header-brand")
export const KHeaderNav = styled("nav", "k-header-nav", { "aria-label": "主要導覽" })
export const KHeaderLink = styled("a", "k-header-link")
export const KHeaderEnd = styled("div", "k-header-end")
