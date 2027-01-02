// Kiln Dialog: UI SDK Dialog behavior (focus trap, Escape, outside press,
// focus return, aria-modal) with Kiln styles. See @ui-sdk/vue/docs/components/dialog.md.
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/vue/dialog"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/material"
import "../button/button.css"
import "./dialog.css"

export const KDialog = Dialog
/** Looks like a Kiln button. Pass data-variant to change it (default secondary). */
export const KDialogTrigger = styled(DialogTrigger, "k-button", { "data-variant": "secondary" })
export const KDialogBackdrop = styled(DialogBackdrop, "k-dialog-backdrop")
export const KDialogContent = styled(DialogContent, "k-dialog-content")
export const KDialogTitle = styled(DialogTitle, "k-dialog-title")
export const KDialogDescription = styled(DialogDescription, "k-dialog-description")
/** Looks like a Kiln button. Pass data-variant to change it (default ghost). */
export const KDialogClose = styled(DialogClose, "k-button", { "data-variant": "ghost" })
export const KDialogHeader = styled("div", "k-dialog-header")
export const KDialogFooter = styled("div", "k-dialog-footer")
