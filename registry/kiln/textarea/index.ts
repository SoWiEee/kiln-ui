// Kiln Textarea: UI SDK Textarea with Kiln styles.
// See @ui-sdk/vue/docs/components/textarea.md.
import { Textarea } from "@ui-sdk/vue/textarea"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/control.css"
import "./textarea.css"

export const KTextarea = styled(Textarea, "k-control k-textarea")
