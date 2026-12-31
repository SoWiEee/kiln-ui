<script setup lang="ts">
import KIcon from "@kiln/icon/KIcon.vue"
import { KToggle, KToggleGroup } from "@kiln/toggle"
</script>

<template>
  <div class="row">
    <KToggle aria-label="加入收藏" data-testid="toggle"><KIcon name="star" /></KToggle>
    <KToggleGroup aria-label="對齊" :default-value="['start']" data-testid="toggle-group">
      <KToggle value="start">靠左</KToggle>
      <KToggle value="center">置中</KToggle>
      <KToggle value="end" disabled>靠右</KToggle>
    </KToggleGroup>
  </div>
</template>
