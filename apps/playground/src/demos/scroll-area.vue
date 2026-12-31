<script setup lang="ts">
import {
  KScrollArea,
  KScrollAreaContent,
  KScrollAreaScrollbar,
  KScrollAreaThumb,
  KScrollAreaViewport,
} from "@kiln/scroll-area"

const notes = Array.from({ length: 14 }, (_, i) => `第 ${i + 1} 則筆記：今天練習了二十分鐘。`)
</script>

<template>
  <KScrollArea class="notes" data-testid="scroll-area">
    <KScrollAreaViewport role="region" aria-label="練習筆記" data-testid="scroll-viewport">
      <KScrollAreaContent>
        <p v-for="n in notes" :key="n" class="note">{{ n }}</p>
      </KScrollAreaContent>
    </KScrollAreaViewport>
    <KScrollAreaScrollbar orientation="vertical" data-testid="scrollbar">
      <KScrollAreaThumb data-testid="scroll-thumb" />
    </KScrollAreaScrollbar>
  </KScrollArea>
</template>

<style scoped>
.notes {
  height: 180px;
  width: min(420px, 100%);
  border: 1px solid var(--kiln-color-border);
  border-radius: var(--kiln-radius-card);
}
.note {
  margin: 0;
  padding: var(--kiln-space-xs) var(--kiln-space-s);
}
</style>
