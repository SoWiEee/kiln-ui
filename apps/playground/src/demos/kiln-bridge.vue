<script setup lang="ts">
// UI SDK parts used directly, without a Kiln wrapper. They still get Kiln's
// colors, radius, fonts and icons through kiln-bridge (web.css plus the --ui-*
// mapping). This is also how the refined components (Calendar, Carousel and the
// like) are laid out.
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from "@ui-sdk/vue/progress"
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue } from "@ui-sdk/vue/slider"
</script>

<template>
  <div class="stack form">
    <Slider :default-value="40" data-testid="slider">
      <SliderValue />
      <SliderControl>
        <SliderTrack>
          <SliderIndicator data-testid="slider-indicator" />
          <SliderThumb aria-label="每日練習分鐘數" data-testid="slider-thumb" />
        </SliderTrack>
      </SliderControl>
    </Slider>
    <Progress :value="60" data-testid="progress">
      <ProgressLabel>本週進度</ProgressLabel>
      <ProgressValue />
      <ProgressTrack>
        <ProgressIndicator data-testid="progress-indicator" />
      </ProgressTrack>
    </Progress>
  </div>
</template>
