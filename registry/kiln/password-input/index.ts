// Kiln Password Input: UI SDK PasswordInput (show and hide without losing the
// caret, hides itself on submit and when the page hides, Caps Lock state) with
// Kiln styles. See @ui-sdk/vue/docs/components/password-input.md.
//
// The toggle draws Kiln's eye (hidden) or eye-off (shown): give it an
// aria-label that says what it does, like 顯示密碼. KPasswordInputCapsLock is a
// note that shows only while Caps Lock is on; put it after the field and give it
// words, since a lone icon does not say why.
import { PasswordInput, PasswordInputControl, PasswordInputToggle } from "@ui-sdk/vue/password-input"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/box.css"
import "./password-input.css"

export const KPasswordInput = styled(PasswordInput, "k-box k-password-input")
export const KPasswordInputControl = styled(PasswordInputControl, "k-box-input")
export const KPasswordInputToggle = styled(PasswordInputToggle, "k-icon-button k-password-input-toggle")
/** A note under the field, shown only while Caps Lock is on. Put it right after KPasswordInput. */
export const KPasswordInputCapsLock = styled("p", "k-password-input-capslock")
