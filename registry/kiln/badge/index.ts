// Kiln Badge: a short label or count beside other content. Not interactive.
// Variants: neutral (default), accent, danger, outline. Digits keep one width,
// so a changing count does not shift the text around it.
import { styled } from "../kiln-styled/styled"
import "./badge.css"

export const KBadge = styled("span", "k-badge", { "data-variant": "neutral" })
