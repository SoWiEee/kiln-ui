// Kiln Speech Card: a situation in everyday words on paper, and under it the
// name of the idea. The reader meets the situation first, then the term.
//
// <KSpeechCard> > <KSpeechCardQuote> + <KSpeechCardName>.
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/material"
import "./speech-card.css"

export const KSpeechCard = styled("article", "k-say")
export const KSpeechCardQuote = styled("p", "k-say-quote")
export const KSpeechCardName = styled("h3", "k-say-name")
