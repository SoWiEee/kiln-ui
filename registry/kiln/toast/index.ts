// Kiln Toast: UI SDK Toast (queue, live-region announcements, F6, swipe,
// timers that pause) with Kiln styles. See @ui-sdk/vue/docs/components/toast.md.
// Place one KToastRegion near the app root and call toast() from anywhere.
import {
  createToaster,
  toast,
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
} from "@ui-sdk/vue/toast"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/material"
import "../button/button.css"
import "./toast.css"

export { createToaster, toast }
/** Bottom end by default. Give it an aria-label in the page's language. */
export const KToastRegion = styled(ToastRegion, "k-toast-region", { side: "bottom", align: "end" })
export const KToast = styled(Toast, "k-toast")
/** An error toast's title gets a mark, so the error never relies on color alone. */
export const KToastTitle = styled(ToastTitle, "k-toast-title")
export const KToastDescription = styled(ToastDescription, "k-toast-description")
export const KToastAction = styled(ToastAction, "k-button k-toast-action", {
  "data-variant": "secondary",
  "data-size": "sm",
})
export const KToastClose = styled(ToastClose, "k-button k-toast-close", {
  "data-variant": "ghost",
  "data-size": "sm",
})
