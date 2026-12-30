// Kiln OTP Input: UI SDK OTPInput (one native input shown as slots: paste,
// autofill, Backspace, arrow keys, form validation) with Kiln styles. See
// @ui-sdk/vue/docs/components/otp-input.md.
//
// Slots are control boxes in the numeral face with tabular digits. The active
// slot takes the focus ring; an empty active slot draws a caret that blinks
// only when motion is allowed.
import { OTPInput, OTPInputGroup, OTPInputSeparator, OTPInputSlot } from "@ui-sdk/vue/otp-input"
import { styled } from "../kiln-styled/styled"
import "./otp-input.css"

export const KOTPInput = styled(OTPInput, "k-otp")
export const KOTPInputGroup = styled(OTPInputGroup, "k-otp-group")
export const KOTPInputSlot = styled(OTPInputSlot, "k-otp-slot")
export const KOTPInputSeparator = styled(OTPInputSeparator, "k-otp-separator")
