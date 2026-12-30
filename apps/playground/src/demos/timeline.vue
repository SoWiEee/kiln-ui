<script setup lang="ts">
import {
  KTimeline,
  KTimelineConnector,
  KTimelineDescription,
  KTimelineItem,
  KTimelineMarker,
  KTimelineTime,
  KTimelineTitle,
} from "@kiln/timeline"
</script>

<template>
  <KTimeline aria-label="課程進度" data-testid="timeline">
    <KTimelineItem status="complete">
      <KTimelineMarker /><KTimelineConnector />
      <KTimelineTitle>認識內耗</KTimelineTitle>
      <KTimelineTime datetime="2026-11-02">11 月 2 日</KTimelineTime>
    </KTimelineItem>
    <KTimelineItem status="current">
      <KTimelineMarker /><KTimelineConnector />
      <KTimelineTitle>情緒的來源</KTimelineTitle>
      <KTimelineTime datetime="2026-11-09">11 月 9 日</KTimelineTime>
      <KTimelineDescription>這週的練習單已開放。<a href="#timeline">打開練習單</a></KTimelineDescription>
    </KTimelineItem>
    <KTimelineItem status="upcoming">
      <KTimelineMarker /><KTimelineConnector />
      <KTimelineTitle>建立界線</KTimelineTitle>
      <KTimelineTime datetime="2026-11-16">11 月 16 日</KTimelineTime>
    </KTimelineItem>
  </KTimeline>
</template>
