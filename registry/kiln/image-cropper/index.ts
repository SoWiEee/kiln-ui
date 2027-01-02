// Kiln Image Cropper: UI SDK ImageCropper (move and resize a selection, or pan
// and zoom the image; arrow keys; aspect ratio; circle; rotate and flip) with
// Kiln refinements. See @ui-sdk/vue/docs/components/image-cropper.md.
//
// A refined component: web.css lays it out. Kiln sets the frame radius, the
// handles and the focus ring. The dimmed area stays a neutral black: it shows
// what is cut away, and a tinted scrim would change the photo's colors. Load
// kiln-bridge/web.css first.
import {
  ImageCropper,
  ImageCropperFlip,
  ImageCropperGrid,
  ImageCropperHandle,
  ImageCropperImage,
  ImageCropperRotate,
  ImageCropperSelection,
  ImageCropperViewport,
  ImageCropperZoom,
} from "@ui-sdk/vue/image-cropper"
import { refined } from "../kiln-styled/styled"
import "../kiln-styled/material"
import "../button/button.css"
import "./image-cropper.css"

export const KImageCropper = refined(ImageCropper, "k-image-cropper")
export const KImageCropperViewport = refined(ImageCropperViewport, "k-image-cropper-viewport")
export const KImageCropperImage = refined(ImageCropperImage, "k-image-cropper-image")
export const KImageCropperSelection = refined(ImageCropperSelection, "k-image-cropper-selection")
export const KImageCropperGrid = refined(ImageCropperGrid, "k-image-cropper-grid")
export const KImageCropperHandle = refined(ImageCropperHandle, "k-image-cropper-handle")
export const KImageCropperZoom = refined(ImageCropperZoom, "k-image-cropper-zoom")
/** Looks like a secondary Kiln button. */
export const KImageCropperRotate = refined(ImageCropperRotate, "k-button", { "data-variant": "secondary", "data-size": "sm" })
/** Looks like a secondary Kiln button. */
export const KImageCropperFlip = refined(ImageCropperFlip, "k-button", { "data-variant": "secondary", "data-size": "sm" })
