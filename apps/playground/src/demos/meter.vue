<script setup lang="ts">
import { KMeter, KMeterIndicator, KMeterLabel, KMeterTrack, KMeterValue } from "@kiln/meter"
</script>

<template>
  <div class="stack form">
    <KMeter :value="72" data-testid="meter">
      <KMeterLabel>儲存空間</KMeterLabel>
      <KMeterValue />
      <KMeterTrack><KMeterIndicator data-testid="meter-indicator" /></KMeterTrack>
    </KMeter>
  </div>
</template>
