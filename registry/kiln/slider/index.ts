// Kiln Slider: UI SDK Slider (one or two thumbs; arrows, Page Up and Down,
// Shift, Home and End; Escape cancels a drag; form value) with Kiln styles. See
// @ui-sdk/vue/docs/components/slider.md.
//
// The fill is the accent, like every Kiln on state. The thumb is a paper disc
// with an accent edge; it shows the focus ring when its hidden range input has
// keyboard focus. The value is tabular, so it does not jitter while dragging.
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue } from "@ui-sdk/vue/slider"
import { styled } from "../kiln-styled/styled"
import "./slider.css"

export const KSlider = styled(Slider, "k-slider")
export const KSliderValue = styled(SliderValue, "k-slider-value")
export const KSliderControl = styled(SliderControl, "k-slider-control")
export const KSliderTrack = styled(SliderTrack, "k-slider-track")
export const KSliderIndicator = styled(SliderIndicator, "k-slider-indicator")
export const KSliderThumb = styled(SliderThumb, "k-slider-thumb")
