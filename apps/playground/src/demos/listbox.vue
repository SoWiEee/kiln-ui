<script setup lang="ts">
import { KListbox, KListboxItem, KListboxItemIndicator } from "@kiln/listbox"
</script>

<template>
  <KListbox class="list" aria-label="想學的主題" multiple :default-value="['sleep']" data-testid="listbox">
    <KListboxItem value="emotion">情緒<KListboxItemIndicator /></KListboxItem>
    <KListboxItem value="sleep">睡眠<KListboxItemIndicator /></KListboxItem>
    <KListboxItem value="focus">專注<KListboxItemIndicator /></KListboxItem>
    <KListboxItem value="relation" disabled>人際（籌備中）<KListboxItemIndicator /></KListboxItem>
  </KListbox>
</template>

<style scoped>
.list {
  width: min(320px, 100%);
}
</style>
