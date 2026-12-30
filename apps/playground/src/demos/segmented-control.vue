<script setup lang="ts">
import { ref } from "vue"
import { KLabel } from "@kiln/label"
import { KSegmentedControl, KSegmentedControlIndicator, KSegmentedControlItem } from "@kiln/segmented-control"

const view = ref("week")
</script>

<template>
  <div class="row">
    <KLabel id="view-label">檢視</KLabel>
    <KSegmentedControl v-model:value="view" aria-labelledby="view-label" name="view" data-testid="segmented">
      <KSegmentedControlIndicator data-testid="segmented-indicator" />
      <KSegmentedControlItem value="day">日</KSegmentedControlItem>
      <KSegmentedControlItem value="week">週</KSegmentedControlItem>
      <KSegmentedControlItem value="month">月</KSegmentedControlItem>
      <KSegmentedControlItem value="year" disabled>年</KSegmentedControlItem>
    </KSegmentedControl>
    <span class="muted" data-testid="segmented-value">{{ view }}</span>
  </div>
</template>
