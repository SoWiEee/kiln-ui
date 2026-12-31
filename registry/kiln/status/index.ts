// Kiln Status: a dot and a word for the state of something (a service, a build,
// a person). The word is required: the dot alone would be color as the only
// signal. Tones: neutral (default), active, danger.
import { styled } from "../kiln-styled/styled"
import "./status.css"

export const KStatus = styled("span", "k-status", { "data-tone": "neutral" })
