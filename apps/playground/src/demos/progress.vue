<script setup lang="ts">
import { KProgress, KProgressIndicator, KProgressLabel, KProgressTrack, KProgressValue } from "@kiln/progress"
</script>

<template>
  <div class="stack form">
    <KProgress :value="3" :max="8" data-testid="kprogress">
      <KProgressLabel>課程進度</KProgressLabel>
      <KProgressValue />
      <KProgressTrack><KProgressIndicator data-testid="kprogress-indicator" /></KProgressTrack>
    </KProgress>
    <KProgress :value="null" aria-label="上傳中" data-testid="kprogress-unknown">
      <KProgressTrack data-testid="kprogress-unknown-track"><KProgressIndicator /></KProgressTrack>
    </KProgress>
  </div>
</template>
