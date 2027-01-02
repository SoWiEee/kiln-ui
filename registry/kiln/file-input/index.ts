// Kiln File Input: UI SDK FileInput (picker, drop and paste, accept and size
// rules, a list with remove buttons, native form submit) with Kiln styles. See
// @ui-sdk/vue/docs/components/file-input.md.
//
// The drop zone is a dashed paper sheet that turns solid while files are over
// it. A drop it would reject says so in words: put the reason in the zone's
// text, since the dashed edge alone carries no meaning. The trigger is a
// secondary Kiln button; KFileInputItemRemove draws Kiln's x.
import {
  FileInput,
  FileInputDropzone,
  FileInputItem,
  FileInputItemRemove,
  FileInputList,
  FileInputTrigger,
} from "@ui-sdk/vue/file-input"
import { styled } from "../kiln-styled/styled"
import { onItemKeydown, onRemoveClick } from "./leave"
import "../kiln-styled/material"
import "../button/button.css"
import "../kiln-styled/box.css"
import "./file-input.css"

export { formatFileSize } from "@ui-sdk/vue/file-input"
export const KFileInput = styled(FileInput, "k-file-input")
export const KFileInputDropzone = styled(FileInputDropzone, "k-file-input-dropzone")
/** Looks like a secondary Kiln button. */
export const KFileInputTrigger = styled(FileInputTrigger, "k-button", { "data-variant": "secondary" })
export const KFileInputList = styled(FileInputList, "k-file-input-list")
/** Kiln default: a removed row fades out, then closes its gap (see leave.ts). */
export const KFileInputItem = styled(FileInputItem, "k-file-input-item", { onKeydown: onItemKeydown })
/** Give it an aria-label that names the file, like 移除 notes.pdf. */
export const KFileInputItemRemove = styled(FileInputItemRemove, "k-icon-button k-file-input-remove", {
  onClick: onRemoveClick,
})
