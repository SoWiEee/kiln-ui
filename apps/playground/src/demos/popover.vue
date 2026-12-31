<script setup lang="ts">
import KButton from "@kiln/button/KButton.vue"
import {
  KPopover,
  KPopoverClose,
  KPopoverContent,
  KPopoverDescription,
  KPopoverTitle,
  KPopoverTrigger,
} from "@kiln/popover"
</script>

<template>
  <div class="row">
    <KPopover>
      <KPopoverTrigger data-testid="popover-trigger">這是什麼？</KPopoverTrigger>
      <KPopoverContent data-testid="popover">
        <KPopoverTitle>學習進度</KPopoverTitle>
        <KPopoverDescription>完成一個單元的練習，進度才會往前。</KPopoverDescription>
        <div class="row">
          <KButton variant="secondary" size="sm">看單元</KButton>
          <KPopoverClose>知道了</KPopoverClose>
        </div>
      </KPopoverContent>
    </KPopover>
    <button type="button" class="plain" data-testid="after-popover">下一個按鈕</button>
  </div>
</template>

<style scoped>
.plain {
  font: inherit;
  padding: var(--kiln-space-xs) var(--kiln-space-sm);
  background: none;
  border: 1px dashed var(--kiln-color-border-strong);
  border-radius: var(--kiln-radius-control);
  color: inherit;
}
</style>
