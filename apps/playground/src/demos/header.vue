<script setup lang="ts">
import KButton from "@kiln/button/KButton.vue"
import { KHeader, KHeaderBar, KHeaderBrand, KHeaderEnd, KHeaderLink, KHeaderNav } from "@kiln/header"

const pages = ["課程", "作業", "成績"]
</script>

<template>
  <KHeader style="width: 100%" data-testid="header">
    <KHeaderBar>
      <KHeaderBrand href="#header">陶藝教室</KHeaderBrand>
      <KHeaderNav aria-label="教室分頁">
        <KHeaderLink v-for="(page, i) in pages" :key="page" href="#header" :aria-current="i === 0 ? 'page' : undefined">
          {{ page }}
        </KHeaderLink>
      </KHeaderNav>
      <KHeaderEnd><KButton size="sm" variant="secondary">登入</KButton></KHeaderEnd>
    </KHeaderBar>
  </KHeader>
</template>
