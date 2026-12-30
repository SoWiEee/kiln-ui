// Kiln Prose: styles the plain elements of long-form text (Markdown, MDX, stored
// HTML) inside it. See prose.css for what it covers and why it stops at Kiln parts.
// Sanitize HTML you did not write before you render it here.
import { styled } from "../kiln-styled/styled"
import "./prose.css"

/** Renders an <article>. For text inside a larger article, put class="k-prose" on your own element. */
export const KProse = styled("article", "k-prose")
/** Small spaced label above a title, such as the article's category. */
export const KKicker = styled("p", "k-kicker")
/** The summary under an article's title. */
export const KLead = styled("p", "k-lead")
