// Kiln Input: UI SDK Input (native <input>, Field wiring, clear button) with
// Kiln styles. See @ui-sdk/vue/docs/components/input.md.
import { Input, InputClear, InputGroup } from "@ui-sdk/vue/input"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/control.css"
import "./input.css"

export const KInput = styled(Input, "k-control k-input")
/** Holds an input with text or buttons around it, drawn as one control. */
export const KInputGroup = styled(InputGroup, "k-input-group")
/** Empties the input. Give it an aria-label in the page's language. */
export const KInputClear = styled(InputClear, "k-input-clear")
