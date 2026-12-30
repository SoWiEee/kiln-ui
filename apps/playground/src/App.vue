<script setup lang="ts">
import { ref } from "vue"
import KButton from "@kiln/button/KButton.vue"

const presses = ref(0)
const theme = ref<"light" | "dark">("light")
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function toggleTheme() {
  theme.value = theme.value === "light" ? "dark" : "light"
  document.documentElement.dataset.theme = theme.value
}
</script>

<template>
  <main class="page">
    <h1>Kiln UI</h1>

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

    <KButton variant="secondary" data-testid="theme" @click="toggleTheme">
      切換為{{ theme === "light" ? "深色" : "淺色" }}
    </KButton>
  </main>
</template>

<style>
.page {
  max-width: 960px;
  margin: 0 auto;
  padding: var(--kiln-space-xl) var(--kiln-space-m);
}
.page h1 {
  font-family: var(--kiln-font-serif);
  font-size: var(--kiln-text-display);
  letter-spacing: 0.06em;
}
.row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--kiln-space-s);
  align-items: center;
}
</style>
