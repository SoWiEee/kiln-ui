<script setup lang="ts">
import KPointHeader from "@kiln/point-header/KPointHeader.vue"
</script>

<template>
  <div data-testid="point-header" style="width: 100%">
    <KPointHeader :number="1" title="六個閱讀練習" subtitle="一次只練一件事" as="h3" />
  </div>
</template>
