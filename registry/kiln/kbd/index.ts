// Kiln Kbd: a key or a shortcut, written as text. KKbdGroup puts several keys
// side by side. A symbol like ⌘ needs a name for screen readers: give it an
// aria-label through <abbr>, or write the word.
import { styled } from "../kiln-styled/styled"
import "./kbd.css"

export const KKbd = styled("kbd", "k-kbd")
export const KKbdGroup = styled("kbd", "k-kbd-group")
