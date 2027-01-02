// Kiln Date Picker: UI SDK DatePicker (type a date or pick one from a
// calendar; ranges; presets; form value in ISO) with Kiln refinements. See
// @ui-sdk/vue/docs/components/date-picker.md.
//
// A refined component like KCalendar, whose CSS it shares: web.css lays it out
// in Kiln colors, Kiln draws the input as a Kiln text control, the trigger with
// Kiln's calendar icon, and the popup as a Kiln surface on the gentle spring.
// Load kiln-bridge/web.css before using it.
import {
  DatePicker,
  DatePickerClear,
  DatePickerContent,
  DatePickerHint,
  DatePickerInput,
  DatePickerPreset,
  DatePickerTrigger,
} from "@ui-sdk/vue/date-picker"
import { defineComponent, h, mergeProps } from "vue"
import { kilnMonth } from "../calendar"
import { refined } from "../kiln-styled/styled"
import "../kiln-styled/control.css"
import "../kiln-styled/box.css"
import "../kiln-styled/material"
import "../button/button.css"
import "../calendar/calendar.css"
import "./date-picker.css"

export {
  CalendarDay as KDatePickerDay,
  CalendarGrid as KDatePickerGrid,
  CalendarHeading as KDatePickerHeading,
  CalendarNext as KDatePickerNext,
  CalendarPrevious as KDatePickerPrevious,
} from "@ui-sdk/vue/date-picker"
/** Kiln default: narrow weekday headers, as on KCalendar. */
export const KDatePicker = refined(DatePicker, "k-date-picker", { weekdayFormat: "narrow" })
export const KDatePickerInput = refined(DatePickerInput, "k-control k-date-picker-input")
/** Draws Kiln's calendar icon. Give it an aria-label, like 選擇日期. */
export const KDatePickerTrigger = refined(DatePickerTrigger, "k-icon-button k-date-picker-trigger")
export const KDatePickerClear = refined(DatePickerClear, "k-icon-button k-date-picker-clear")
export const KDatePickerHint = refined(DatePickerHint, "k-date-picker-hint")
const DatePickerSurface = refined(DatePickerContent, "k-date-picker-content", { sideOffset: 4 })
/**
 * Kiln defaults: 4px under the field, and without a slot the same month view
 * as KCalendar (Chinese step labels, days as bare numbers). Calendar parts work
 * inside it: pass your own slot to change the layout.
 */
export const KDatePickerContent = defineComponent({
  name: "KilnDatePickerContent",
  inheritAttrs: false,
  props: {
    previousLabel: { type: String, default: "上個月" },
    nextLabel: { type: String, default: "下個月" },
  },
  setup(props, { attrs, slots }) {
    const month = () => kilnMonth({ previous: props.previousLabel, next: props.nextLabel })()
    return () => h(DatePickerSurface, mergeProps(attrs), { default: slots.default ?? month })
  },
})
export const KDatePickerPreset = refined(DatePickerPreset, "k-button", { "data-variant": "ghost", "data-size": "sm" })
