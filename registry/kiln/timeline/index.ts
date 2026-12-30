// Kiln Timeline: UI SDK Timeline (dated events as a list or a feed, one tab
// stop with arrow keys between events) with Kiln styles. See
// @ui-sdk/vue/docs/components/timeline.md.
//
// For changelogs, course schedules and order progress. A marker column with a
// hairline connector; done events fill the marker with the accent, the current
// one rings it, upcoming ones are hollow. The time is tabular and muted.
import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@ui-sdk/vue/timeline"
import { styled } from "../kiln-styled/styled"
import "./timeline.css"

export const KTimeline = styled(Timeline, "k-timeline")
export const KTimelineItem = styled(TimelineItem, "k-timeline-item")
export const KTimelineMarker = styled(TimelineMarker, "k-timeline-marker")
export const KTimelineConnector = styled(TimelineConnector, "k-timeline-connector")
export const KTimelineTitle = styled(TimelineTitle, "k-timeline-title")
export const KTimelineTime = styled(TimelineTime, "k-timeline-time")
export const KTimelineDescription = styled(TimelineDescription, "k-timeline-description")
