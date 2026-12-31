// Kiln Color Picker: UI SDK ColorPicker (an area and channel sliders you drag
// or step with arrow keys, a text field for any CSS color, presets, the eye
// dropper) with Kiln refinements. See @ui-sdk/vue/docs/components/color-picker.md.
//
// A refined component: UI SDK's web.css lays it out, in Kiln colors through
// kiln-bridge, and Kiln sets the corners, the text fields and the focus ring.
// Load kiln-bridge/web.css before using it. The gradients and swatches are the
// colors being chosen, so they are the one place Kiln shows raw color.
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaCanvas,
  ColorPickerAreaThumb,
  ColorPickerChannelInput,
  ColorPickerEyeDropper,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
} from "@ui-sdk/vue/color-picker"
import { refined } from "../kiln-styled/styled"
import "../kiln-styled/control.css"
import "../kiln-styled/box.css"
import "./color-picker.css"

export const KColorPicker = refined(ColorPicker, "k-color-picker")
export const KColorPickerArea = refined(ColorPickerArea, "k-color-picker-area")
export const KColorPickerAreaCanvas = refined(ColorPickerAreaCanvas, "k-color-picker-canvas")
export const KColorPickerAreaThumb = refined(ColorPickerAreaThumb, "k-color-picker-thumb")
export const KColorPickerSlider = refined(ColorPickerSlider, "k-color-picker-slider")
export const KColorPickerSliderThumb = refined(ColorPickerSliderThumb, "k-color-picker-thumb")
export const KColorPickerSwatch = refined(ColorPickerSwatch, "k-color-picker-swatch")
export const KColorPickerInput = refined(ColorPickerInput, "k-control k-color-picker-input")
export const KColorPickerChannelInput = refined(ColorPickerChannelInput, "k-control k-color-picker-channel")
/** Draws Kiln's pipette. Give it an aria-label, like 從畫面取色. */
export const KColorPickerEyeDropper = refined(ColorPickerEyeDropper, "k-icon-button k-color-picker-eye-dropper")
export const KColorPickerSwatches = refined(ColorPickerSwatches, "k-color-picker-swatches")
export const KColorPickerSwatchItem = refined(ColorPickerSwatchItem, "k-color-picker-swatch-item")
