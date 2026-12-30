<script setup lang="ts">
import { KCollapsible, KCollapsiblePanel, KCollapsibleTrigger } from "@kiln/collapsible"
</script>

<template>
  <KCollapsible data-testid="collapsible" class="w-wide">
    <KCollapsibleTrigger>課程介紹</KCollapsibleTrigger>
    <KCollapsiblePanel data-testid="collapsible-panel">
      <p>八個單元，每週一個。每個單元附一份練習單，完成後才會解鎖下一個。</p>
      <a href="#collapsible">回到上方</a>
    </KCollapsiblePanel>
  </KCollapsible>
</template>
