<script setup lang="ts">
import {
  KColorPicker,
  KColorPickerArea,
  KColorPickerAreaThumb,
  KColorPickerInput,
  KColorPickerSlider,
  KColorPickerSliderThumb,
  KColorPickerSwatches,
  KColorPickerSwatchItem,
} from "@kiln/color-picker"
</script>

<template>
  <KColorPicker default-value="#c2410c" aria-label="主題色" data-testid="color-picker" class="color-picker">
    <KColorPickerArea>
      <KColorPickerAreaThumb data-testid="color-area-thumb" />
    </KColorPickerArea>
    <KColorPickerSlider channel="hue">
      <KColorPickerSliderThumb />
    </KColorPickerSlider>
    <KColorPickerInput aria-label="色碼" data-testid="color-input" />
    <KColorPickerSwatches aria-label="預設色">
      <KColorPickerSwatchItem value="#c2410c" />
      <KColorPickerSwatchItem value="#1d4ed8" />
      <KColorPickerSwatchItem value="#15803d" />
    </KColorPickerSwatches>
  </KColorPicker>
</template>

<style scoped>
.color-picker {
  width: min(280px, 100%);
}
</style>
