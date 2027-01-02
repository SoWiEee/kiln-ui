// Kiln Alert Dialog: UI SDK AlertDialog (alertdialog role, focus on the least
// destructive answer, an outside press keeps it open, Escape closes) with the
// Kiln Dialog look. See @ui-sdk/vue/docs/components/alert-dialog.md.
//
// For a question that needs an answer before anything else, such as confirming a
// deletion. Put Cancel first: opening focuses the first Close part.
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@ui-sdk/vue/alert-dialog"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/material"
import "../button/button.css"
import "../dialog/dialog.css"

export const KAlertDialog = AlertDialog
/** Looks like a Kiln button. Pass data-variant to change it (default secondary). */
export const KAlertDialogTrigger = styled(AlertDialogTrigger, "k-button", { "data-variant": "secondary" })
export const KAlertDialogBackdrop = styled(AlertDialogBackdrop, "k-dialog-backdrop")
export const KAlertDialogContent = styled(AlertDialogContent, "k-dialog-content")
export const KAlertDialogTitle = styled(AlertDialogTitle, "k-dialog-title")
export const KAlertDialogDescription = styled(AlertDialogDescription, "k-dialog-description")
/** Looks like a Kiln button. Pass data-variant (danger for the destructive answer). Default ghost. */
export const KAlertDialogClose = styled(AlertDialogClose, "k-button", { "data-variant": "ghost" })
export const KAlertDialogHeader = styled("div", "k-dialog-header")
export const KAlertDialogFooter = styled("div", "k-dialog-footer")
