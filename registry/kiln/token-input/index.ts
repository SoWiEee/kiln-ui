// Kiln Token Input: UI SDK TokenInput (editable text mixed with tokens for
// people, files and tags; the caret steps past a token in one press; undo and
// redo) with Kiln styles. See @ui-sdk/vue/docs/components/token-input.md.
//
// The editor is a Kiln text control; tokens are chips on the muted surface. Put
// a KTriggerMenu inside for suggestions. A selected token takes the accent.
import { TokenInput, TokenInputEditor, TokenInputToken, TokenInputTokenRemove } from "@ui-sdk/vue/token-input"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/control.css"
import "../kiln-styled/box.css"
import "./token-input.css"

export const KTokenInput = styled(TokenInput, "k-token-input")
export const KTokenInputEditor = styled(TokenInputEditor, "k-control k-token-input-editor")
export const KTokenInputToken = styled(TokenInputToken, "k-token")
/** Draws Kiln's x. Give it an aria-label that names the token. */
export const KTokenInputTokenRemove = styled(TokenInputTokenRemove, "k-icon-button k-token-remove")
