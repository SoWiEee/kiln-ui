<script setup lang="ts">
import { KSection, KSectionBody, KSectionTitle, KSheet, KWave } from "@kiln/section"

const tones = [
  { tone: "moss", title: "方法" },
  { tone: "cocoa", title: "提問" },
]
</script>

<template>
  <div class="stack" style="width: 100%">
    <KSection v-for="t in tones" :key="t.tone" :data-tone="t.tone" :data-testid="`section-${t.tone}`" data-scribble style="width: 100%; padding-block: 24px">
      <KSectionBody>
        <KSectionTitle as="h4">{{ t.title }}</KSectionTitle>
        <KSheet>
          <p>內文放在紙卡上，字才清楚。</p>
          <KWave />
          <p>同一頁挑三到四種色調，深淺交替。</p>
        </KSheet>
      </KSectionBody>
    </KSection>
  </div>
</template>
