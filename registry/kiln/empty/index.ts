// Kiln Empty: what a list, table or page shows when it has nothing yet. Say what
// is missing and give the next step as a button in KEmptyActions.
import { styled } from "../kiln-styled/styled"
import "./empty.css"

export const KEmpty = styled("div", "k-empty")
/** Wraps a decorative KIcon. */
export const KEmptyIcon = styled("div", "k-empty-icon", { "aria-hidden": "true" })
export const KEmptyTitle = styled("p", "k-empty-title")
export const KEmptyDescription = styled("p", "k-empty-description")
export const KEmptyActions = styled("div", "k-empty-actions")
