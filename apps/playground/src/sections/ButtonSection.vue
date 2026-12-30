<script setup lang="ts">
import { ref } from "vue"
import KButton from "@kiln/button/KButton.vue"

const presses = ref(0)
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
</script>

<template>
  <section aria-labelledby="buttons">
    <h2 id="buttons">Button</h2>
    <div class="row">
      <KButton data-testid="primary" @click="presses++">主要按鈕</KButton>
      <KButton variant="secondary">次要按鈕</KButton>
      <KButton variant="ghost">文字按鈕</KButton>
      <KButton variant="danger">刪除</KButton>
      <KButton size="sm">小按鈕</KButton>
      <KButton disabled>停用</KButton>
      <KButton data-testid="pending" pending-announcement="儲存中" @click="() => wait(800)">
        儲存
      </KButton>
    </div>
    <p data-testid="presses">按了 {{ presses }} 次</p>
  </section>
</template>
