// Kiln Calendar: UI SDK Calendar (one date, several, or a range from a month
// grid: arrows, Page Up and Down, Home and End, Escape cancels a range) with
// Kiln refinements. See @ui-sdk/vue/docs/components/calendar.md.
//
// A refined component: UI SDK's web.css lays out the grid, in Kiln colors
// through kiln-bridge. Kiln sets the selection (accent fill), today (bold, accent
// underline), the focus ring, and unavailable days (struck through, never
// opacity alone). Load kiln-bridge/web.css before using it.
//
// Without a default slot, KCalendar renders the whole month with Kiln parts:
// days show bare numbers (in zh-TW, Intl would write 1日 in every cell; each day
// keeps its full date as its accessible name), and Previous and Next draw Kiln
// chevrons, named by previous-label and next-label (default 上個月, 下個月).
import {
  Calendar,
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarMonthSelect,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  CalendarYearSelect,
} from "@ui-sdk/vue/calendar"
import { defineComponent, h, mergeProps } from "vue"
import { refined } from "../kiln-styled/styled"
import "../kiln-styled/box.css"
import "./calendar.css"

export const KCalendarPrevious = refined(CalendarPrevious, "k-icon-button k-calendar-step k-calendar-previous")
export const KCalendarNext = refined(CalendarNext, "k-icon-button k-calendar-step k-calendar-next")
export const KCalendarHeading = refined(CalendarHeading, "k-calendar-heading")
export const KCalendarMonthSelect = refined(CalendarMonthSelect, "k-calendar-select")
export const KCalendarYearSelect = refined(CalendarYearSelect, "k-calendar-select")
export const KCalendarGrid = refined(CalendarGrid, "k-calendar-grid")
export const KCalendarWeekdays = CalendarWeekdays
export const KCalendarWeekday = refined(CalendarWeekday, "k-calendar-weekday")
export const KCalendarWeeks = CalendarWeeks
export const KCalendarDay = refined(CalendarDay, "k-calendar-day")

/**
 * The month view Kiln renders when a calendar gets no slot: header with
 * Kiln-labelled steps, weekdays, and days as bare numbers (UI SDK's own
 * default writes "11日" in zh-TW). KDatePickerContent reuses it.
 */
export function kilnMonth(labels: { previous: string; next: string }) {
  return () => [
    h("div", { class: "k-calendar-header" }, [
      h(KCalendarPrevious, { "aria-label": labels.previous }),
      h(KCalendarHeading),
      h(KCalendarNext, { "aria-label": labels.next }),
    ]),
    h(KCalendarGrid, null, {
      default: () => [
        h(KCalendarWeekdays, null, { default: ({ index }: { index: number }) => h(KCalendarWeekday, { index }) }),
        h(KCalendarWeeks, null, {
          default: ({ cell }: { cell: { date: string } }) =>
            h(KCalendarDay, { value: cell.date }, { default: () => String(Number(cell.date.slice(8, 10))) }),
        }),
      ],
    }),
  ]
}

export const KCalendar = defineComponent({
  name: "KilnCalendar",
  inheritAttrs: false,
  props: {
    previousLabel: { type: String, default: "上個月" },
    nextLabel: { type: String, default: "下個月" },
  },
  setup(props, { attrs, slots }) {
    const month = () => kilnMonth({ previous: props.previousLabel, next: props.nextLabel })()
    // Kiln default: narrow weekday headers (日 一 二, S M T). zh-TW's short form
    // (週日 週一) crowds a 7-column grid; screen readers still hear full names.
    return () =>
      h(Calendar, mergeProps({ weekdayFormat: "narrow" }, attrs, { class: "k-calendar" }), {
        default: slots.default ?? month,
      })
  },
})
