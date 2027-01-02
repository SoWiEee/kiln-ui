// Kiln Stepper: UI SDK Stepper (steps as buttons with arrow keys between them,
// panels, next and back, linear or free) with Kiln styles. See
// @ui-sdk/vue/docs/components/stepper.md.
//
// The indicator is a numeral disc: done steps fill with the accent and draw a
// check, the current step has an accent ring, upcoming steps a hairline. The
// title says the state in words through its position and aria-current.
import {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperNext,
  StepperPanel,
  StepperPrevious,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@ui-sdk/vue/stepper"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/material"
import "../button/button.css"
import "./stepper.css"

export const KStepper = styled(Stepper, "k-stepper")
export const KStepperList = styled(StepperList, "k-stepper-list")
export const KStepperItem = styled(StepperItem, "k-stepper-item")
export const KStepperTrigger = styled(StepperTrigger, "k-stepper-trigger")
export const KStepperIndicator = styled(StepperIndicator, "k-stepper-indicator")
export const KStepperTitle = styled(StepperTitle, "k-stepper-title")
export const KStepperDescription = styled(StepperDescription, "k-stepper-description")
export const KStepperSeparator = styled(StepperSeparator, "k-stepper-separator")
export const KStepperPanel = styled(StepperPanel, "k-stepper-panel")
/** Looks like a secondary Kiln button. */
export const KStepperPrevious = styled(StepperPrevious, "k-button", { "data-variant": "secondary" })
/** Looks like a primary Kiln button. */
export const KStepperNext = styled(StepperNext, "k-button")
