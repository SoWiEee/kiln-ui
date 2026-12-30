<script setup lang="ts">
import {
  KImageCropper,
  KImageCropperHandle,
  KImageCropperImage,
  KImageCropperSelection,
  KImageCropperViewport,
} from "@kiln/image-cropper"
</script>

<template>
  <KImageCropper
    aria-label="封面照片"
    src="/kiln-sample.svg"
    :aspect-ratio="16 / 9"
    class="cropper"
    data-testid="cropper"
  >
    <KImageCropperViewport>
      <KImageCropperImage alt="封面照片" />
      <KImageCropperSelection data-testid="crop-selection" />
      <KImageCropperHandle position="nw" />
      <KImageCropperHandle position="se" />
    </KImageCropperViewport>
  </KImageCropper>
</template>

<style scoped>
.cropper {
  width: min(420px, 100%);
}
</style>
