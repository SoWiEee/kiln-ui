<script setup lang="ts">
import { KSeparator } from "@kiln/separator"
</script>

<template>
  <div class="stack w-wide">
    <div class="row">
      <span>講義</span>
      <KSeparator orientation="vertical" data-testid="separator-vertical" />
      <span>練習單</span>
      <KSeparator orientation="vertical" />
      <span>討論</span>
    </div>
    <KSeparator data-testid="separator" />
    <p class="muted">分隔線只畫一條細線，不能聚焦，報讀時會說出方向。</p>
  </div>
</template>
