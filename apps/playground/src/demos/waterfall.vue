<script setup lang="ts">
import { KWaterfall, KWaterfallBar, KWaterfallRow, KWaterfallRowHeader } from "@kiln/waterfall"

const requests = [
  { value: "document", label: "/", start: 0, duration: 182 },
  { value: "font", label: "noto-serif-tc.woff2", start: 120, duration: 340 },
  { value: "script", label: "app.js", start: 192, duration: 410 },
]
</script>

<template>
  <KWaterfall class="w-wide" aria-label="頁面請求" :items="requests" data-testid="waterfall">
    <KWaterfallRow v-for="r in requests" :key="r.value" :value="r.value">
      <KWaterfallRowHeader>{{ r.label }}</KWaterfallRowHeader>
      <KWaterfallBar />
    </KWaterfallRow>
  </KWaterfall>
</template>
