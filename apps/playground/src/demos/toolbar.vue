<script setup lang="ts">
import { KToggle, KToggleGroup } from "@kiln/toggle"
import { KToolbar, KToolbarButton, KToolbarSeparator } from "@kiln/toolbar"
</script>

<template>
  <KToolbar aria-label="文字格式" data-testid="toolbar">
    <KToolbarButton>復原</KToolbarButton>
    <KToolbarButton>重做</KToolbarButton>
    <KToolbarSeparator />
    <KToggleGroup aria-label="樣式" multiple>
      <KToggle value="bold">粗體</KToggle>
      <KToggle value="mark">螢光筆</KToggle>
    </KToggleGroup>
    <KToolbarSeparator />
    <KToolbarButton>插入連結</KToolbarButton>
  </KToolbar>
</template>
