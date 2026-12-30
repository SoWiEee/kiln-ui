<script setup lang="ts">
import { KSlider, KSliderControl, KSliderIndicator, KSliderThumb, KSliderTrack, KSliderValue } from "@kiln/slider"
</script>

<template>
  <div class="stack form">
    <KSlider name="pace" :default-value="3" :min="1" :max="5" data-testid="kslider">
      <span class="slider-label">每週單元數</span>
      <KSliderValue />
      <KSliderControl>
        <KSliderTrack>
          <KSliderIndicator data-testid="kslider-indicator" />
          <KSliderThumb aria-label="每週單元數" data-testid="kslider-thumb" />
        </KSliderTrack>
      </KSliderControl>
    </KSlider>
  </div>
</template>

<style scoped>
.slider-label {
  font-weight: 500;
}
</style>
